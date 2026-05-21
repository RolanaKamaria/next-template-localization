"use client";
import { signOut } from "next-auth/react";
import React from "react";
import { BeatLoader } from "react-spinners";

const Error = ({ error, status }) => {
  if (status === 401) {
    signOut();
  }
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          width: "100%",
          height: "calc(100vh - 70px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "white",
          color: "#7f7f7f",
          textAlign: "center",
          paddingInline: "12px",
        }}
      >
        {status === 401 ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "7px",
            }}
          >
            <span style={{ fontSize: "16px" }}>Logging out ...</span>
            <BeatLoader color={"#7f7f7f"} size={14} />
          </div>
        ) : (
          error
        )}
      </div>
    </div>
  );
};

export default Error;
