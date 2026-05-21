"use client";
import { usePathname } from "next/navigation";
import { useEffect, ReactNode } from "react";
import LoadingComponent from "./LoadingComponent";
import { useDispatch, useSelector } from "react-redux";
import { selectLoader, toggleLoader } from "@/Redux/Slices/loaderSlice";
import type { RootState } from "@/Redux/store";

interface RouteChangingProps {
  children: ReactNode;
}

const RouteChanging: React.FC<RouteChangingProps> = ({ children }) => {
  const path = usePathname();
  const dispatch = useDispatch();
  const loading = useSelector(selectLoader);

  useEffect(() => {
    // Reset loading when path changes
    const timer = setTimeout(() => {
      dispatch(toggleLoader(false));
    }, 3000); // Keeping your existing 3s timeout

    return () => clearTimeout(timer);
  }, [path, dispatch]);

  return <>{loading ? <LoadingComponent /> : children}</>;
};

export default RouteChanging;
