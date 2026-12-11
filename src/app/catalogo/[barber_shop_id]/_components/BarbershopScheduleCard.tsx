"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { TimeClock } from "@mui/x-date-pickers/TimeClock";
import { Dayjs } from "dayjs";
import { useState } from "react";
import { IoIosClose } from "react-icons/io";
import { AddNewTime } from "@/lib/supabase/barberShop";
import { createClient } from "@/lib/supabase/client";

export default function BarberShopScheduleCard({
  barberShopId,
}: {
  barberShopId: string;
}) {
  const { showBarberShopScheduleCard, setShowBarberShopScheduleCard } =
    useBarberShopContext();
  const [newTime, setNewTime] = useState<Dayjs | null>(null);
  const [monday, setMonday] = useState<boolean>(false);
  const [tuesday, setTuesday] = useState<boolean>(false);
  const [wednesday, setWednesday] = useState<boolean>(false);
  const [thursday, setThursday] = useState<boolean>(false);
  const [friday, setFriday] = useState<boolean>(false);
  const [saturday, setSaturday] = useState<boolean>(false);
  const [sunday, setSunday] = useState<boolean>(false);

  return (
    <AnimatePresence initial={true}>
      {showBarberShopScheduleCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 w-[60%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            onClick={() => {
              setShowBarberShopScheduleCard(false);
              setMonday(false);
              setTuesday(false);
              setWednesday(false);
              setThursday(false);
              setFriday(false);
              setSaturday(false);
              setSunday(false);
              setNewTime(null);
            }}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
          </button>

          <h2 className="text-2xl font-bold">Defina um novo horário</h2>

          <div className="flex flex-col justify-center items-center">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <TimeClock
                ampm={false}
                onChange={(newValue) => setNewTime(newValue)}
                value={newTime}
              ></TimeClock>
            </LocalizationProvider>

            <h2 className="text-2xl">{newTime?.format("HH:mm")}</h2>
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
              const supabase = createClient();

              const { data } = await supabase.auth.getUser();

              await AddNewTime(
                barberShopId,
                data.user?.id,
                newTime?.format("HH:mm"),
                monday,
                tuesday,
                wednesday,
                thursday,
                friday,
                saturday,
                sunday,
              );

              setShowBarberShopScheduleCard(false);
              setMonday(false);
              setTuesday(false);
              setWednesday(false);
              setThursday(false);
              setFriday(false);
              setSaturday(false);
              setSunday(false);
              setNewTime(null);
            }}
          >
            Adicionar novo horário
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
