import React, { forwardRef } from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert, { AlertProps, AlertColor } from "@mui/material/Alert";

// Properly typed Alert component
const Alert = forwardRef<HTMLDivElement, AlertProps>(
  function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
  },
);

interface ToastProps {
  msg: string;
  setMsg: (msg: string) => void;
  severity?: AlertColor;
}

const Toast: React.FC<ToastProps> = ({ msg, setMsg, severity = "info" }) => {
  return (
    <Snackbar
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      open={!!msg} // Converted string to boolean for correct typing
      autoHideDuration={3000}
      onClose={() => setMsg("")}>
      <Alert
        onClose={() => setMsg("")}
        severity={severity}
        sx={{
          // Check severity string equality properly
          backgroundColor:
            severity === "success" ? "var(--main-color)" : undefined,
        }}>
        {msg}
      </Alert>
    </Snackbar>
  );
};

export default Toast;
