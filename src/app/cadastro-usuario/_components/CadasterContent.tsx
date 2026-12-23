"use client";

import CardCadaster from "../_components/CardCadaster";
import CardConfirmationEmail from "../_components/CardConfirmationEmail";
import useCadasterContext from "../_hooks/useCadasterContext";
import useUserAppointmentContext from "../../_hooks/useUserAppointmentContext";
import ToastCorteJa from "@/components/notification/ToastCorteJa";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CadasterUserContent({
  isUserAutenticated,
}: {
  isUserAutenticated: boolean;
}) {
  const router = useRouter();
  const { setMessage, setShowToastCorteJa, setIsError } =
    useToastCorteJaContext();
  const { showCardConfirmation } = useCadasterContext();
  const { showUserAppointmentCard } = useUserAppointmentContext();

  useEffect(() => {
    if (isUserAutenticated) {
      setMessage("Você já está logado");
      setIsError(true);
      setShowToastCorteJa(true);
      router.push("/");
    }
  }, [router, setMessage, setShowToastCorteJa, setIsError, isUserAutenticated]);

  return (
    <>
      <ToastCorteJa></ToastCorteJa>
      <CardConfirmationEmail></CardConfirmationEmail>

      <main
        className={`${showUserAppointmentCard && "blur-md brightness-50 pointer-events-none select-none"} flex flex-col justify-center items-center`}
      >
        <div
          className={`flex flex-row justify-center items-center w-full h-full ${showCardConfirmation && "blur-2xl"}`}
        >
          <CardCadaster></CardCadaster>
        </div>
      </main>
    </>
  );
}
