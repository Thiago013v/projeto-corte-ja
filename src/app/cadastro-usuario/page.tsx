"use client";

import CardCadaster from "./_components/CardCadaster";
import CardConfirmationEmail from "./_components/CardConfirmationEmail";
import useCadasterContext from "./_hooks/useCadasterContext";
import useUserAppointmentContext from "../_hooks/useUserAppointmentContext";
import ToastCorteJa from "@/components/notification/ToastCorteJa";

export default function CadasterUser() {
  const { showCardConfirmation } = useCadasterContext();
  const { showUserAppointmentCard } = useUserAppointmentContext();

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
