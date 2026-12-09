"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { useState, useEffect } from "react";
import AvailableTimeSlotsCard from "./AvailableTimeSlotsCard";
import CalendarCard from "./CalendarCard";

export default function AppointmentSchedulingCard({
  barberShopId,
}: {
  barberShopId: string;
}) {
  const { showAppointmentSchedulingCard } = useBarberShopContext();
  const [showCalendarCard, setShowCalendarCard] = useState<boolean>(true);
  const [showAvailableTimeSlotsCard, setShowAvailableTimeSlotsCard] =
    useState<boolean>(false);
  const [chosenDay, setChosenDay] = useState<{
    nameDayEN: string;
    nameDayPT: string;
  }>();

  useEffect(() => {
    console.log(chosenDay);
  }, [chosenDay]);

  return (
    <AnimatePresence initial={true}>
      {showAppointmentSchedulingCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {showCalendarCard && (
            <CalendarCard
              setShowCalendarCard={setShowCalendarCard}
              setShowAvailableTimeSlotsCard={setShowAvailableTimeSlotsCard}
              setChosenDay={setChosenDay}
            ></CalendarCard>
          )}

          {showAvailableTimeSlotsCard && (
            <AvailableTimeSlotsCard
              barberShopId={barberShopId}
              nameDayEn={chosenDay?.nameDayEN}
              nameDayPt={chosenDay?.nameDayPT}
              setShowAvailableTimeSlotsCard={setShowAvailableTimeSlotsCard}
              setShowCalendarCard={setShowCalendarCard}
            ></AvailableTimeSlotsCard>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
