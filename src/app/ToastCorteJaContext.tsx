"use client";

import React, { createContext } from "react";
import { useState } from "react";

interface ToastCorteJaContextType {
  showToastCorteJa: boolean;
  setShowToastCorteJa: (boolean: boolean) => void;
  message: string;
  setMessage: (message: string) => void;
  isError: boolean;
  setIsError: (boolean: boolean) => void;
  isSucess: boolean;
  setIsSucess: (boolean: boolean) => void;
}

export const ToastCorteJaContext =
  createContext<ToastCorteJaContextType | null>(null);

export default function ToastCorteJaContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showToastCorteJa, setShowToastCorteJa] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const [isError, setIsError] = useState<boolean>(false);
  const [isSucess, setIsSucess] = useState<boolean>(false);

  return (
    <ToastCorteJaContext.Provider
      value={{
        showToastCorteJa,
        setShowToastCorteJa,
        isError,
        isSucess,
        message,
        setIsError,
        setIsSucess,
        setMessage,
      }}
    >
      {children}
    </ToastCorteJaContext.Provider>
  );
}
