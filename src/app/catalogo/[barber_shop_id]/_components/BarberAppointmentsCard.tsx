"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import MiniBarberAppointmentCard from "./MiniBarberAppointmentCard";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";

export interface BarberAppointmentsType {
  schedulingdId: string;
  customerId: string;
  customerName: string;
  date: Date;
}

export default function BarberAppointmentsCard({
  barberShopId,
}: {
  barberShopId: string;
}) {
  const { showBarberAppointmentsCard, setShowBarberAppointmentsCard } =
    useBarberShopContext();
  const [barberAppointmentsList, setBarberAppointmentsList] =
    useState<BarberAppointmentsType[]>();

  useEffect(() => {
    async function updateBarberAppointmentsList() {
      const supabase = createClient();

      const barberSchedules = await supabase
        .from("scheduling")
        .select("scheduling_id, user_id, scheduled_time")
        .eq("barber_shop_id", barberShopId);

      const listBarberAppointments: BarberAppointmentsType[] = [];

      if (barberSchedules.data && barberSchedules.data.length > 0) {
        for (let i = 0; i < barberSchedules.data.length; i++) {
          const customerInfo = await supabase
            .from("users")
            .select("full_name")
            .eq("user_id", barberSchedules.data[i].user_id);

          if (customerInfo.data && customerInfo.data.length > 0) {
            const date = new Date(barberSchedules.data[i].scheduled_time);

            listBarberAppointments.push({
              schedulingdId: barberSchedules.data[i].scheduling_id,
              customerName: customerInfo.data[0].full_name,
              customerId: barberSchedules.data[i].user_id,
              date: date,
            });
          } else {
            break;
          }
        }
      }

      setBarberAppointmentsList(listBarberAppointments);
    }

    updateBarberAppointmentsList();
  }, [barberShopId]);

  return (
    <AnimatePresence initial={false}>
      {showBarberAppointmentsCard ? (
        <motion.div
          className="flex flex-col items-center  bg-surface rounded-lg max-sm:w-full max-md:w-[60%] shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 h-[40%] overflow-auto"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            className="absolute top-1 right-1 cursor-pointer"
            onClick={() => setShowBarberAppointmentsCard(false)}
          >
            <IoIosClose className="text-4xl"></IoIosClose>
          </button>
          <h2 className="text-2xl font-bold mb-4 mt-4">Horários Agendados</h2>

          <ul className="m-auto flex flex-col justify-center items-center gap-3">
            {barberAppointmentsList && barberAppointmentsList?.length > 0 ? (
              barberAppointmentsList?.map(
                (currentAppointment: BarberAppointmentsType) => (
                  <li key={currentAppointment.schedulingdId}>
                    <MiniBarberAppointmentCard
                      schedulingdId={currentAppointment.schedulingdId}
                      barberShopId={barberShopId}
                      customerId={currentAppointment.customerId}
                      customerName={currentAppointment.customerName}
                      date={currentAppointment.date}
                      barberAppointmentsList={barberAppointmentsList}
                      setBarberAppointmentsList={setBarberAppointmentsList}
                    ></MiniBarberAppointmentCard>
                  </li>
                ),
              )
            ) : (
              <li className="text-2xl text-zinc-500 font-bold">
                Sua barbearia não tem nenhum agendamento
              </li>
            )}
          </ul>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
