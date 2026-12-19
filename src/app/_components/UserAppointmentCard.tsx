"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useUserAppointmentContext from "../_hooks/useUserAppointmentContext";
import { getUserAppointments } from "@/lib/supabase/user";
import { useState, useEffect } from "react";
import { IoIosClose } from "react-icons/io";
import { UserAppointmentType } from "../_type/UserAppointmentsType";
import MiniUserAppointmentCard from "./MiniUserAppointmentCard";

export default function UserAppointmentCard() {
  const { showUserAppointmentCard, setShowUserAppointmentCard } =
    useUserAppointmentContext();
  const [appointmentsList, setAppointmentsList] = useState<
    UserAppointmentType[] | undefined
  >(undefined);

  useEffect(() => {
    async function getAppointments() {
      const appointments: UserAppointmentType[] | undefined =
        await getUserAppointments();

      setAppointmentsList(appointments);
    }

    getAppointments();
  }, []);

  return (
    <AnimatePresence initial={false}>
      {showUserAppointmentCard ? (
        <motion.div
          className="flex flex-col items-center  bg-surface rounded-lg max-sm:w-full max-md:w-[60%] shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 h-[40%] overflow-auto"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            className="absolute top-1 right-1 cursor-pointer"
            onClick={() => setShowUserAppointmentCard(false)}
          >
            <IoIosClose className="text-4xl"></IoIosClose>
          </button>
          <h2 className="text-2xl font-bold mt-4 mb-4">
            Seus horários agendados
          </h2>

          <ul className="flex flex-col justify-center items-center m-auto overflow-auto gap-3">
            {appointmentsList && appointmentsList.length > 0 ? (
              appointmentsList.map(
                (currentAppointment: UserAppointmentType) => (
                  <li key={currentAppointment.schedulingdId}>
                    <MiniUserAppointmentCard
                      schedulingdId={currentAppointment.schedulingdId}
                      barberShopId={currentAppointment.barberShopId}
                      barberId={currentAppointment.barberId}
                      dateFormatted={currentAppointment.dateFormated}
                      timeFormatted={currentAppointment.timeFormated}
                      customerName={currentAppointment.customerName}
                      setUserAppointmentList={setAppointmentsList}
                      userAppointmentList={appointmentsList}
                    ></MiniUserAppointmentCard>
                  </li>
                ),
              )
            ) : (
              <li className="text-2xl text-zinc-500 font-bold">
                Você não tem nenhum corte agendado
              </li>
            )}
          </ul>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
