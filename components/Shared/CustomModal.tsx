"use client";
import React from "react";

export const showCustomModal = () => {
  const element = document.querySelector(".ccustomModal") as HTMLElement;
  if (element) {
    element.style.display = "flex";
  }
};

export const closeDeleteModal = () => {
  const element = document.querySelector(".ccustomModal") as HTMLElement;
  if (element) {
    element.style.display = "none";
  }
};

interface CustomModalProps {
  children: React.ReactNode;
  deleteFunc?: () => void;
  confirm?: string;
}

const CustomModal: React.FC<CustomModalProps> = ({
  children,
  deleteFunc,
  confirm = "delete",
}) => {
  return (
    <div className="deleteModal ccustomModal hidden fixed z-[101] w-full h-full bg-black/50 justify-center items-center top-0 ltr:left-0 rtl:right-0">
      <div className="bg-white min-w-[70%] max-w-[70%]">{children}</div>
    </div>
  );
};

export default CustomModal;
