import React from "react";

const ThreeDots: React.FC = () => {
  return (
    <div className="flex justify-center items-center space-x-2">
      {/* Changed class to className for TSX compatibility */}
      <div className="w-[10px] h-[10px] bg-white rounded-full animate-bounce"></div>
      <div className="w-[10px] h-[10px] bg-white rounded-full animate-bounce"></div>
      <div className="w-[10px] h-[10px] bg-white rounded-full animate-bounce"></div>
    </div>
  );
};

export default ThreeDots;
