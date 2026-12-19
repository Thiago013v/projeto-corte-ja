"use client";

import useUserAppointmentContext from "../_hooks/useUserAppointmentContext";

export default function ButtonShowAppointments() {
  const { setShowUserAppointmentCard } = useUserAppointmentContext();

  return (
    <button
      className="bg-secondary pt-1.5 pb-1.5 pr-8 pl-8 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer"
      onClick={() => setShowUserAppointmentCard(true)}
    >
      Agendamentos
    </button>
  );
}
