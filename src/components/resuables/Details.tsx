import Image from "next/image";
import React from "react";

interface DetailsProps {
  image: string;
  title: string;
  desc1: string;
  info1: string;
  desc2: string;
  info2: string;
  desc3: string;
  info3: string;
  desc4?: string;
  info4?: string;
}

const Details: React.FC<DetailsProps> = ({
  image,
  title,
  desc1,
  info1,
  desc2,
  info2,
  desc3,
  info3,
  desc4,
  info4,
}) => {
  return (
    <div className="space-y-4 flex items-start gap-5">
      <div className="relative sm:h-[450px] h-[350px] sm:w-[318px] w-[250px]">
        <Image
          src={`/images/${image}`}
          alt={title}
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <div>
        <h1 className="text-[42px] font-bold">{title}</h1>
        <p>
          {desc1}: {info1}
        </p>
        <p>
          {desc2}: {info2}
        </p>
        <p>
          {desc3}: {info3}
        </p>
        {desc4 && info4 && (
          <p>
            {desc4}: {info4}
          </p>
        )}
      </div>
    </div>
  );
};

export default Details;
