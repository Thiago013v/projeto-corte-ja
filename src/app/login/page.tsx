"use client";

import CardLogin from "./_components/CardLogin";
import useUserAppointmentContext from "../_hooks/useUserAppointmentContext";

export default function Login() {
  const { showUserAppointmentCard } = useUserAppointmentContext();

  return (
    <main
      className={`${showUserAppointmentCard && "blur-md brightness-50 pointer-events-none select-none"} flex flex-col justify-center items-center`}
    >
      <CardLogin></CardLogin>
    </main>
  );
}
