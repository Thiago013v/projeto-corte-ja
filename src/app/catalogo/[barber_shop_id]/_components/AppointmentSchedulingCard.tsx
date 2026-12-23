"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { useState } from "react";
import AvailableTimeSlotsCard from "./AvailableTimeSlotsCard";
import CalendarCard from "./CalendarCard";
import ConfirmCutCard from "./ConfirmCutCard";

export interface DateScheduleType {
  day: number | undefined;
  month: number | undefined;
  year: number | undefined;
  hour?: string;
  timeId?: string;
  date?: string;
}

export default function AppointmentSchedulingCard({
  barberShopId,
}: {
  barberShopId: string;
}) {
  const { showAppointmentSchedulingCard } = useBarberShopContext();
  const [showCalendarCard, setShowCalendarCard] = useState<boolean>(true);
  const [showAvailableTimeSlotsCard, setShowAvailableTimeSlotsCard] =
    useState<boolean>(false);
  const [showConfirmCutCard, setShowConfirmCutCard] = useState<boolean>(false);
  const [chosenDay, setChosenDay] = useState<{
    nameDayEN: string;
    nameDayPT: string;
  }>();
  const [dateSchedule, setDateSchedule] = useState<DateScheduleType>();

  return (
    <AnimatePresence initial={false}>
      {showAppointmentSchedulingCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 max-sm:w-full max-md:w-[60%] w-[40%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {showCalendarCard && (
            <CalendarCard
              setShowCalendarCard={setShowCalendarCard}
              setShowAvailableTimeSlotsCard={setShowAvailableTimeSlotsCard}
              setChosenDay={setChosenDay}
              setDateSchedule={setDateSchedule}
            ></CalendarCard>
          )}

          {showAvailableTimeSlotsCard && (
            <AvailableTimeSlotsCard
              barberShopId={barberShopId}
              nameDayEn={chosenDay?.nameDayEN}
              nameDayPt={chosenDay?.nameDayPT}
              setShowAvailableTimeSlotsCard={setShowAvailableTimeSlotsCard}
              setShowCalendarCard={setShowCalendarCard}
              setShowConfirmCutCard={setShowConfirmCutCard}
              showConfirmCutCard={showConfirmCutCard}
              dateSchedule={dateSchedule}
              setDateSchedule={setDateSchedule}
            ></AvailableTimeSlotsCard>
          )}

          <ConfirmCutCard
            showConfirmCutCard={showConfirmCutCard}
            setShowConfirmCutCard={setShowConfirmCutCard}
            dateSchedule={dateSchedule}
            barberShopId={barberShopId}
            setShowAvailableSlotsCard={setShowAvailableTimeSlotsCard}
            setShowCalendarCard={setShowCalendarCard}
          ></ConfirmCutCard>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
