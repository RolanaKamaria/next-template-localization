"use client";
import React from "react";

export const showDeleteModal = () => {
  const element = document.querySelector(".deleteModal") as HTMLElement;
  if (element) {
    element.style.display = "flex";
  }
};

interface DeleteModalProps {
  deleteFunc: () => void;
  text?: string;
  confirm?: string;
}

const DeleteModal: React.FC<DeleteModalProps> = ({
  deleteFunc,
  text = "ARE YOU SURE??",
  confirm = "delete",
}) => {
  const closeDeleteModal = () => {
    const element = document.querySelector(".deleteModal") as HTMLElement;
    if (element) {
      element.style.display = "none";
    }
  };

  return (
    <div className="deleteModal hidden fixed z-[101] w-full h-full bg-black/50 justify-center items-center">
      <div className="bg-white rounded-lg p-3 w-[90%] sm:w-[75%] md:w-[50%] flex flex-col gap-7 py-7 items-center">
        <span className="font-bold">{text}</span>
        <div className="flex gap-5">
          <button
            onClick={closeDeleteModal}
            className="bg-mainColor500 text-white rounded-md px-3 py-1">
            Cancel
          </button>
          <button
            onClick={() => {
              closeDeleteModal();
              deleteFunc();
            }}
            className="bg-mainColor capitalize text-white rounded-md px-3 py-1">
            {confirm}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
