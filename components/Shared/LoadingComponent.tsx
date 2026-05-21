import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

const LoadingComponent: React.FC = () => {
  return (
    <div className="w-full h-full flex justify-center items-center bg-mainColor">
      <CircularProgress
        sx={{
          color: "white",
        }}
      />
    </div>
  );
};

export default LoadingComponent;
