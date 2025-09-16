import { createContext, useContext } from "react";
import { useState } from "react";
import SnackBar from "../Commponnts/SnackBar";

let ToastContext = createContext({});

export function ToastProvider({ children }) {
  // States
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [resultcolor, setRecolor] = useState("");

  //  اجباري بدك تحطة داخل كومبوننت لانو ستيت
  function showHideToast(message, resultColore) {
    setOpen(true);
    setMessage(message);
    setRecolor(resultColore);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  }

  return (
    <ToastContext.Provider value={{ showHideToast: showHideToast }}>
      <SnackBar
        Open={open}
        Message={message}
        ResultColor={resultcolor}
      ></SnackBar>
      {children}
    </ToastContext.Provider>
  );
}

// مشان اذا حدا بدو يستخدم البيانات تبع  الكونكست بعمل اليوز هون

export let useToast = () => {
  return useContext(ToastContext);
};
