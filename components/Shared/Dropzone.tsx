"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useDropzone, FileWithPath, Accept } from "react-dropzone";
import { BsUpload } from "react-icons/bs";

// Assuming these utility functions are defined elsewhere
import {
  downloadBase64File,
  downloadBase64FilePDF,
  downloadUrlFile,
  downloadUrlPDF,
} from "@/lib/downloadBase64File";

const baseStyle = {
  flex: 1,
  display: "flex",
  alignItems: "center",
  height: "100%",
  borderWidth: 1.2,
  borderRadius: 7,
  borderColor: "rgb(184, 186, 191)",
  borderStyle: "dashed",
  backgroundColor: "#cfd3dd",
  color: "#000",
  outline: "none",
  transition: "border .24s ease-in-out",
  fontSize: "12px",
};

const focusedStyle = {
  borderColor: "#2196f3",
};

const acceptStyle = {
  borderColor: "#00e676",
};

const rejectStyle = {
  borderColor: "#ff1744",
};

type AcceptFileType = "pdf" | "images" | "excel";

interface MyDropzoneProps {
  placeholder?: string;
  isError?: boolean;
  onChange: (files: (File | string)[]) => void;
  multiple?: boolean;
  defaultFile?: (File | string)[];
  isClientStyle?: boolean;
  fileName?: string;
  acceptFileType?: AcceptFileType;
}

function MyDropzone({
  placeholder,
  isError,
  onChange,
  multiple = false,
  defaultFile,
  isClientStyle = false,
  fileName,
  acceptFileType = "pdf",
}: MyDropzoneProps) {
  const [files, setFiles] = useState<(FileWithPath | string)[]>([]);

  useEffect(() => {
    if (files.length === 0 && defaultFile) {
      if (multiple) setFiles([...defaultFile]);
      else setFiles([defaultFile[0]]);
    }
  }, [defaultFile, multiple]);

  const onDrop = useCallback(
    (acceptedFiles: FileWithPath[]) => {
      setFiles((p) => [...acceptedFiles]);
      onChange([...acceptedFiles]);
    },
    [onChange],
  );

  // Define accepted mime types based on prop
  const getAcceptTypes = (): Accept => {
    if (acceptFileType === "images") {
      return {
        "image/png": [".png"],
        "image/jpeg": [".jpg", ".jpeg"],
      };
    } else if (acceptFileType === "excel") {
      return {
        "text/csv": [".csv"],
        "application/vnd.ms-excel": [".xls"],
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
          ".xlsx",
        ],
      };
    } else {
      return { "application/pdf": [".pdf"] };
    }
  };

  const { getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({
      onDrop,
      accept: getAcceptTypes(),
      multiple,
    });

  const clientFlowStyle = {
    height: "50px",
    maxHeight: "50px",
    borderWidth: 2,
    borderColor: "rgb(229, 231, 235) !important",
    backgroundColor: "#fff !important",
  };

  const style = useMemo(
    () => ({
      ...baseStyle,
      ...(isClientStyle ? clientFlowStyle : {}),
      ...(isFocused ? focusedStyle : {}),
      ...(isDragAccept ? acceptStyle : {}),
      ...(isDragReject ? rejectStyle : {}),
    }),
    [isFocused, isDragAccept, isDragReject, isClientStyle],
  );

  return (
    <>
      <div
        {...getRootProps({ style })}
        className={`${isError ? "!border-red-500 !border-[1.5px]" : ""}`}>
        <input {...getInputProps()} />
        <div className="text-center flex items-center justify-center space-x-2 w-full">
          <BsUpload />
          <p>
            {placeholder || "Drop some files here, or click to select files"}
          </p>
        </div>
      </div>
      <div className="mt-1 text-center">
        {files.map((file, index) => (
          <span
            style={{ display: "block" }}
            className="text-xs cursor-pointer"
            onClick={() =>
              acceptFileType === "pdf"
                ? downloadUrlPDF(file, fileName)
                : downloadUrlFile(file, fileName)
            }
            rel="noreferrer"
            key={`${typeof file === "string" ? file : file.path}-${index}`}>
            {typeof file === "string" ? file : file.path}
          </span>
        ))}
      </div>
    </>
  );
}

export default MyDropzone;
