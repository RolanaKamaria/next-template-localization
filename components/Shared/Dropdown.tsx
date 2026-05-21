"use client";
import React, { useState, ReactNode, Dispatch, SetStateAction } from "react";
import { BsChevronDown } from "react-icons/bs";
import { IoMdArrowDropdown } from "react-icons/io";

interface ClientDropdownProps {
  title: string;
  children: ReactNode;
  btnClassName?: string;
  containerClassName?: string;
}

export const ClientDropdown: React.FC<ClientDropdownProps> = ({
  title,
  children,
  btnClassName,
  containerClassName,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`w-full h-full ${containerClassName} box-border`}>
      <button
        className={`font-bold block w-full h-full relative ${btnClassName} box-border`}
        onClick={() => setIsOpen((prevState) => !prevState)}>
        <div className="container text-white flex justify-between items-center">
          <span className="inline-block">{title}</span>
          <IoMdArrowDropdown
            className={`${
              isOpen ? "rotate-180" : "rotate-0"
            } transition-all text-2xl`}
          />
        </div>
      </button>

      <div
        className={`${
          isOpen ? "" : "h-0 overflow-hidden"
        } transition-all relative z-50 w-full box-border`}>
        {children}
      </div>
    </div>
  );
};

interface DropdownProps {
  title: string;
  children: ReactNode;
  icon?: ReactNode;
  showText?: boolean;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const Dropdown: React.FC<DropdownProps> = ({
  title,
  children,
  icon,
  showText,
  isOpen,
  setIsOpen,
}) => {
  return (
    <div>
      <button
        onClick={() => setIsOpen((p) => !p)}
        className={`flex ${
          showText ? "justify-between px-6" : "justify-center px-1"
        } items-center py-3 w-full space-x-2 border-b border-mainColor`}>
        <div className="flex items-center space-x-2 ">
          {icon}
          <span className={showText ? "" : "hidden"}>{title}</span>
        </div>
        <BsChevronDown
          className={`${isOpen ? "rotate-180" : "rotate-0"} transition-all`}
        />
      </button>
      <div className={`${isOpen ? "" : "h-0 overflow-hidden"} transition-all`}>
        {children}
      </div>
    </div>
  );
};

export default Dropdown;
