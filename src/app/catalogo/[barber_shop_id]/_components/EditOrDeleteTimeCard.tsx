"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { DeleteTime } from "@/lib/supabase/barberShop";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimeClock } from "@mui/x-date-pickers/TimeClock";
import { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { IoIosClose } from "react-icons/io";
import { createClient } from "@/lib/supabase/client";
import { EditTime } from "@/lib/supabase/barberShop";

export default function EditOrDeleteTimeCard({
  setShowEditOrDeleteTimeCard,
}: {
  setShowEditOrDeleteTimeCard: (boolean: boolean) => void;
}) {
  const { InfoConfirmEditOrDeleteTimeCard } = useBarberShopContext();
  const [currentTime, setCurrentTime] = useState<Dayjs | null>(null);
  const [monday, setMonday] = useState<boolean>(false);
  const [tuesday, setTuesday] = useState<boolean>(false);
  const [wednesday, setWednesday] = useState<boolean>(false);
  const [thursday, setThursday] = useState<boolean>(false);
  const [friday, setFriday] = useState<boolean>(false);
  const [saturday, setSaturday] = useState<boolean>(false);
  const [sunday, setSunday] = useState<boolean>(false);

  useEffect(() => {
    if (InfoConfirmEditOrDeleteTimeCard?.editOrDelete === "edit") {
      async function updateWeekDays() {
        const supabase = createClient();

        const { data } = await supabase
          .from("times")
          .select(
            "time, monday, tuesday, wednesday, thursday, friday, saturday, sunday",
          )
          .eq("barber_shop_id", InfoConfirmEditOrDeleteTimeCard?.barberShopId)
          .eq("barber_id", InfoConfirmEditOrDeleteTimeCard?.userId)
          .eq("time_id", InfoConfirmEditOrDeleteTimeCard?.timeId);

        if (data && data.length > 0) {
          const date = new Date();

          const year = date.getUTCFullYear();
          const month = date.getUTCMonth();
          const day = date.getUTCDay();

          setCurrentTime(
            dayjs(`${year}-${month}-${day}T${data[0].time.slice(0, 5)}`),
          );

          for (const [month, isTrue] of Object.entries(data[0])) {
            if (month === "monday" && isTrue) {
              setMonday(true);
            } else if (month === "tuesday" && isTrue) {
              setTuesday(true);
            } else if (month === "wednesday" && isTrue) {
              setWednesday(true);
            } else if (month === "thursday" && isTrue) {
              setThursday(true);
            } else if (month === "friday" && isTrue) {
              setFriday(true);
            } else if (month === "saturday" && isTrue) {
              setSaturday(true);
            } else if (month === "sunday" && isTrue) {
              setSunday(true);
            }
          }
        }
      }

      updateWeekDays();
    }
  }, [InfoConfirmEditOrDeleteTimeCard]);

  return (
    <AnimatePresence initial={false}>
      {InfoConfirmEditOrDeleteTimeCard?.editOrDelete === "delete" ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 w-[70%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="font-bold">
            Atenção: excluir este horário afetará{" "}
            <span className="font-extrabold">TODOS</span> os dias da semana.
          </h2>

          <div className="flex flex-row justify-center items-center gap-2">
            <button
              className="bg-cards p-2 pl-4 pr-4 rounded-md text-primary hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={() => setShowEditOrDeleteTimeCard(false)}
            >
              Cancelar
            </button>
            <button
              className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={async () => {
                await DeleteTime(
                  InfoConfirmEditOrDeleteTimeCard.barberShopId,
                  InfoConfirmEditOrDeleteTimeCard.timeId,
                  InfoConfirmEditOrDeleteTimeCard.userId,
                );

                setShowEditOrDeleteTimeCard(false);
                return;
              }}
            >
              Confirmar
            </button>
          </div>
        </motion.div>
      ) : InfoConfirmEditOrDeleteTimeCard?.editOrDelete === "edit" ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 w-full"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            onClick={() => setShowEditOrDeleteTimeCard(false)}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
          </button>

          <h2 className="text-2xl font-bold">Edite o Horário</h2>

          <div className="flex flex-col justify-center items-center">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimeClock
                ampm={false}
                onChange={(newValue) => setCurrentTime(newValue)}
                value={currentTime}
              ></TimeClock>
            </LocalizationProvider>

            <h2 className="text-2xl">{currentTime?.format("HH:mm")}</h2>
          </div>

          <p>Decida, abaixo, quais dias atenderão nesse horário</p>

          <div className="flex flex-row justify-center items-center gap-2">
            <button
              className={`p-2 ${monday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setMonday(!monday)}
            >
              Segunda-Feira
            </button>
            <button
              className={`p-2 ${tuesday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setTuesday(!tuesday)}
            >
              Terça-Feira
            </button>
            <button
              className={`p-2 ${wednesday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setWednesday(!wednesday)}
            >
              Quarta-Feira
            </button>
            <button
              className={`p-2 ${thursday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setThursday(!thursday)}
            >
              Quinta-Feira
            </button>
            <button
              className={`p-2 ${friday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setFriday(!friday)}
            >
              Sexta-Feira
            </button>
            <button
              className={`p-2 ${saturday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setSaturday(!saturday)}
            >
              Sábado
            </button>
            <button
              className={`p-2 ${sunday ? "bg-secondary" : "bg-zinc-400"} hover:bg-hover-secondary cursor-pointer rounded-lg text-surface`}
              onClick={() => setSunday(!sunday)}
            >
              Domingo
            </button>
          </div>

          <button
            className="p-2 bg-secondary hover:bg-hover-secondary rounded-lg text-surface mt-4 w-[50%] font-bold cursor-pointer"
            onClick={async () => {
              await EditTime(
                InfoConfirmEditOrDeleteTimeCard.barberShopId,
                InfoConfirmEditOrDeleteTimeCard.userId,
                InfoConfirmEditOrDeleteTimeCard.timeId,
                currentTime?.format("HH:mm"),
                monday,
                tuesday,
                wednesday,
                thursday,
                friday,
                saturday,
                sunday,
              );

              setShowEditOrDeleteTimeCard(false);
            }}
          >
            Adicionar novo horário
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
