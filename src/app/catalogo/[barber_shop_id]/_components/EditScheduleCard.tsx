"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { useState } from "react";
import WeekDaysCard from "./WeekDaysCard";

export default function EditScheduleCard() {
  const { showEditScheduleCard, setShowEditScheduleCard } =
    useBarberShopContext();
  const [showWeekDaysCard, setShowWeekDaysCard] = useState<boolean>(true);
  const [chosenDay, setChosenDay] = useState<{
    nameDayEN: string;
    nameDayPT: string;
  }>();

  return (
    <AnimatePresence initial={true}>
      {showEditScheduleCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4  w-[60%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {showWeekDaysCard && (
            <WeekDaysCard
              setChosenDay={setChosenDay}
              setShowWeekDaysCard={setShowWeekDaysCard}
            ></WeekDaysCard>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
