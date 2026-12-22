"Use client";

import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";
import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { GoAlert } from "react-icons/go";
import { FaCheckCircle } from "react-icons/fa";
import { useEffect } from "react";

export default function ToastCorteJa() {
  const {
    showToastCorteJa,
    isError,
    isSucess,
    message,
    setShowToastCorteJa,
    setMessage,
    setIsError,
    setIsSucess,
  } = useToastCorteJaContext();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsError(false);
      setIsSucess(false);
      setMessage("");
      setShowToastCorteJa(false);
    }, 4000);

    return () => {
      clearTimeout(timeoutId);
    };
  });

  return (
    <AnimatePresence initial={true}>
      {showToastCorteJa ? (
        <motion.div
          initial={{ opacity: 0, marginTop: 0 }}
          animate={{ opacity: 1, marginTop: 30, animation: "5s" }}
          exit={{ opacity: 0, marginTop: -30 }}
          className="flex flex-row justify-center items-center gap-2 pr-2 pl-2 h-15 absolute m-auto top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface border-3 border-secondary rounded-md shadow-md z-10000"
        >
          {isError && <GoAlert className="text-red-500" />}
          {isSucess && <FaCheckCircle className="text-green-500" />}
          <h2>{message}</h2>
        </motion.div>
      ) : null}
      ;
    </AnimatePresence>
  );
}
