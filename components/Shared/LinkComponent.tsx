"use client";
import { toggleLoader } from "@/Redux/Slices/loaderSlice";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { CSSProperties, ReactNode } from "react";
import { useDispatch } from "react-redux";

interface LinkComponentProps {
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  passedObject?: Record<string, any>;
  prefetch?: boolean;
}

const LinkComponent: React.FC<LinkComponentProps> = ({
  href,
  children,
  className,
  style,
  passedObject = {},
  prefetch = true,
}) => {
  const path = usePathname();
  const dispatch = useDispatch();

  return (
    <Link
      prefetch={prefetch}
      href={{ pathname: href, query: { object: JSON.stringify(passedObject) } }}
      className={className}
      style={style}
      onClick={() => {
        if (path !== href && !href.startsWith(`${path}#`)) {
          dispatch(toggleLoader(true));
        }
      }}>
      {children}
    </Link>
  );
};

export default LinkComponent;
