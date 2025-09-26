"use client";

import Image from "next/image";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let newErrors: { email?: string; password?: string } = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    // Password validation
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else {
      // must be 8+ characters, contain at least 1 letter and 1 number
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
      if (!passwordRegex.test(password)) {
        newErrors.password =
          "Password must be at least 8 characters and include letters and numbers";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    router.push("/overview");
  };

  const handleInputChange =
    (field: "email" | "password") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (field === "email") setEmail(e.target.value);
      if (field === "password") setPassword(e.target.value);

      // Clear error for the field being typed
      setErrors((prev) => ({ ...prev, [field]: "" }));
    };

  return (
    <div className="flex min-h-screen">
      {/* Left side with logo */}
      <div className="hidden md:flex w-1/3 bg-[var(--color-primary)] items-center justify-center">
        <Image
          src="/images/logo.svg"
          alt="Star Wars Logo"
          width={300}
          height={300}
          priority
        />
      </div>

      {/* Right side login card */}
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-[468px] rounded-lg border border-[#A4A7B74D] bg-white p-8">
          <div className="md:w-[335px] w-full mx-auto">
            <h2 className="md:text-[24px] text-xl leading-[32px] font-semibold text-[#434854]">
              Login
            </h2>
            <p className="mt-1 text-base leading-[24px] text-[#737373]">
              Kindly enter your details to log in
            </p>

            <form
              onSubmit={handleSubmit}
              className="md:mt-[3rem] mt-8 space-y-10"
            >
              {/* Email */}
              <div className="relative">
                <label
                  htmlFor="email"
                  className="absolute -top-2 left-3 bg-white px-1 text-[12px] text-[#B0B9C8]"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={handleInputChange("email")}
                  className={`block w-full rounded-md border px-3 py-3 text-sm text-[#0B2253] input-focus-primary ${
                    errors.email
                      ? "border-red-500 focus:border-red-500"
                      : "border-[#A4A7B7]"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              {/* Password */}
              <div className="relative">
                <label
                  htmlFor="password"
                  className="absolute -top-2 left-3 bg-white px-1 text-[12px] text-[#B0B9C8]"
                >
                  Password
                </label>

                <div
                  className={`flex items-center w-full rounded-md border px-3 text-sm input-focus-primary ${
                    errors.password
                      ? "border-red-500 focus-within:border-red-500"
                      : "border-[#A4A7B7]"
                  }`}
                >
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={handleInputChange("password")}
                    className="flex-1 py-3 text-[#0B2253] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="ml-2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <FiEyeOff size={18} />
                    ) : (
                      <FiEye size={18} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full text-color rounded-lg cursor-pointer bg-[var(--color-primary-2)] px-4 h-[48px] hover:bg-[var(--color-primary-2)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary-2)] focus:ring-offset-1"
              >
                Log in
              </button>
            </form>

            {/* Links */}
            <div className="mt-4 text-center">
              <a href="#" className="text-[var(--color-primary-2)] ">
                Forgot your password?
              </a>
            </div>

            {/* Footer */}
            <div className="md:mt-[4rem] mt-[1.5rem] text-center text-xs text-gray-500 space-x-2">
              <a href="#" className="underline text-[var(--color-primary)]">
                Privacy Policy
              </a>
              <span className="text-[#B0B9C8]">and</span>
              <a href="#" className="underline text-[var(--color-primary)]">
                Terms of services
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
