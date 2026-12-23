"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { DateScheduleType } from "./AppointmentSchedulingCard";
import { ScheduleAppointment } from "@/lib/supabase/barberShop";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";

export default function ConfirmCutCard({
  showConfirmCutCard,
  setShowConfirmCutCard,
  dateSchedule,
  barberShopId,
  setShowAvailableSlotsCard,
  setShowCalendarCard,
}: {
  showConfirmCutCard: boolean;
  setShowConfirmCutCard: (boolean: boolean) => void;
  dateSchedule: DateScheduleType | undefined;
  barberShopId: string;
  setShowAvailableSlotsCard: (boolean: boolean) => void;
  setShowCalendarCard: (boolean: boolean) => void;
}) {
  const { setShowAppointmentSchedulingCard } = useBarberShopContext();
  const { setIsError, setIsSucess, setShowToastCorteJa, setMessage } =
    useToastCorteJaContext();

  const month = dateSchedule?.month;

  const day = dateSchedule?.day;
  const year = dateSchedule?.year;
  const time = dateSchedule?.hour?.slice(0, 5);
  const nameMonth =
    month === 1
      ? "Janeiro"
      : month === 2
        ? "Fevereiro"
        : month === 3
          ? "Março"
          : month === 4
            ? "Abril"
            : month === 5
              ? "Maio"
              : month === 6
                ? "Junho"
                : month === 7
                  ? "Julho"
                  : month === 8
                    ? "Agosto"
                    : month === 9
                      ? "Setembro"
                      : month === 10
                        ? "Outubro"
                        : month === 11
                          ? "Novembro"
                          : "Dezembro";

  return (
    <AnimatePresence initial={false}>
      {showConfirmCutCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 w-full"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2>
            Deseja confirmar o corte para o dia {day} de {nameMonth} de {year}{" "}
            às {time}?
          </h2>

          <div className="flex flex-row justify-center items-center gap-2">
            <button
              className="bg-cards p-2 pl-4 pr-4 rounded-md text-primary hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={() => setShowConfirmCutCard(false)}
            >
              Cancelar
            </button>
            <button
              className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={async () => {
                const error = await ScheduleAppointment(
                  barberShopId,
                  dateSchedule?.day,
                  dateSchedule?.month,
                  dateSchedule?.year,
                  dateSchedule?.hour,
                  dateSchedule?.timeId,
                );

                if (error) {
                  setIsError(true);
                  setMessage("Não foi possível confirmar o agendamento");
                  setShowToastCorteJa(true);
                  return;
                }

                setIsSucess(true);
                setMessage("Agendamento confirmado com sucesso");
                setShowToastCorteJa(true);
                setShowConfirmCutCard(false);
                setShowAvailableSlotsCard(false);
                setShowAppointmentSchedulingCard(false);
                setShowCalendarCard(true);
              }}
            >
              Confirmar
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
