import React from "react";
import CircularProgress from "@mui/material/CircularProgress";

// Define the interface for the component props
interface CellLoadingComponentProps {
  size?: number | string;
}

const CellLoadingComponent: React.FC<CellLoadingComponentProps> = ({ size = 40 }) => {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <CircularProgress
        sx={{
          color: "blue",
          maxWidth: size,
          maxHeight: size,
        }}
      />
    </div>
  );
};

export default CellLoadingComponent;