"use client";

import CardLogin from "../_components/CardLogin";
import useUserAppointmentContext from "../../_hooks/useUserAppointmentContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";

export default function LoginContent({
  isUserAutenticated,
}: {
  isUserAutenticated: boolean;
}) {
  const { showUserAppointmentCard } = useUserAppointmentContext();
  const router = useRouter();
  const { setMessage, setShowToastCorteJa, setIsError } =
    useToastCorteJaContext();

  useEffect(() => {
    if (isUserAutenticated) {
      setMessage("Você já está logado");
      setIsError(true);
      setShowToastCorteJa(true);
      router.push("/");
    }
  }, [router, setMessage, setShowToastCorteJa, setIsError, isUserAutenticated]);

  return (
    <main
      className={`${showUserAppointmentCard && "blur-md brightness-50 pointer-events-none select-none"} flex flex-col justify-center items-center`}
    >
      <CardLogin></CardLogin>
    </main>
  );
}
