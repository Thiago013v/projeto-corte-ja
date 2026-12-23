"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { useState } from "react";
import WeekDaysCard from "./WeekDaysCard";
import DayTimeSlotsCard from "./DayTimeSlotsCard";
import EditOrDeleteTimeCard from "./EditOrDeleteTimeCard";

export default function EditScheduleCard({
  barberShopId,
}: {
  barberShopId: string;
}) {
  const { showEditScheduleCard } = useBarberShopContext();
  const [showWeekDaysCard, setShowWeekDaysCard] = useState<boolean>(true);
  const [showDayTimesSlotsCard, setShowDayTimeSlotsCard] =
    useState<boolean>(false);
  const [showEditOrDeleteTimeCard, setShowEditOrDeleteTimeCard] =
    useState<boolean>(false);
  const [chosenDay, setChosenDay] = useState<{
    nameDayEN: string;
    nameDayPT: string;
  }>();

  return (
    <AnimatePresence initial={true}>
      {showEditScheduleCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 max-sm:w-full w-[70%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {showWeekDaysCard && (
            <WeekDaysCard
              setChosenDay={setChosenDay}
              setShowWeekDaysCard={setShowWeekDaysCard}
              setDayTimeSlotsCard={setShowDayTimeSlotsCard}
            ></WeekDaysCard>
          )}
          {showDayTimesSlotsCard && (
            <DayTimeSlotsCard
              barberShopId={barberShopId}
              nameDayEn={chosenDay?.nameDayEN}
              nameDayPt={chosenDay?.nameDayPT}
              setShowDayTimeSlotsCard={setShowDayTimeSlotsCard}
              setShowWeekDaysCard={setShowWeekDaysCard}
              showEditOrDeleteTimeCard={showEditOrDeleteTimeCard}
              setShowEditOrDeleteTimeCard={setShowEditOrDeleteTimeCard}
            ></DayTimeSlotsCard>
          )}

          {showEditOrDeleteTimeCard && (
            <EditOrDeleteTimeCard
              setShowDayTimeSlotsCard={setShowDayTimeSlotsCard}
              setShowEditOrDeleteTimeCard={setShowEditOrDeleteTimeCard}
              setShowWeekDaysCard={setShowWeekDaysCard}
            ></EditOrDeleteTimeCard>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
