import { useContext } from "react";
import { ToastCorteJaContext } from "../ToastCorteJaContext";

export default function useToastCorteJaContext() {
  const response = useContext(ToastCorteJaContext);

  if (!response) {
    throw new Error("[ERRO] Não se pode utilizar dados fora do PROVIDER");
  }

  const {
    setShowToastCorteJa,
    showToastCorteJa,
    isError,
    isSucess,
    message,
    setIsError,
    setIsSucess,
    setMessage,
  } = response;

  return {
    setShowToastCorteJa,
    showToastCorteJa,
    isError,
    isSucess,
    message,
    setIsError,
    setIsSucess,
    setMessage,
  };
}
