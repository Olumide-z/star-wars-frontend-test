import React from "react";
import { IoMdSquare } from "react-icons/io";

interface WidgetProps {
  title: string;
  number: number | string;
  iconColor: string;
}

const Widget: React.FC<WidgetProps> = ({ title, number, iconColor }) => {
  return (
    <div className="md:w-[208px] w-full h-[130px] bg-white rounded-lg shadow-sm p-4 animate-fadeIn">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-base leading-[24px] text-[#303B54]">{title}</h3>
        <IoMdSquare className={iconColor} />
      </div>
      <div className="mt-2">
        <p className="text-base font-bold text-[#303B54]">{number}</p>
        <p className="text-[#00992B] text-[11px]">20 More than yesterday</p>
      </div>
    </div>
  );
};

export default Widget;

// Skeleton Component
export const WidgetSkeleton = () => {
  return (
    <div className="md:w-[208px] w-full h-[130px] bg-white rounded-lg shadow-sm p-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
        <div className="h-6 w-6 bg-gray-200 rounded"></div>
      </div>
      <div className="mt-4">
        <div className="h-6 w-16 bg-gray-200 rounded mb-2"></div>
        <div className="h-3 w-24 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};
