"use client";

import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";

export default function WeekDaysCard({
  setChosenDay,
  setShowWeekDaysCard,
  setDayTimeSlotsCard,
}: {
  setChosenDay: (chosenDay: { nameDayEN: string; nameDayPT: string }) => void;
  setShowWeekDaysCard: (boolean: boolean) => void;
  setDayTimeSlotsCard: (boolean: boolean) => void;
}) {
  const { setShowEditScheduleCard } = useBarberShopContext();

  return (
    <>
      <button
        onClick={() => setShowEditScheduleCard(false)}
        className="cursor-pointer"
      >
        <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
      </button>

      <h2 className="text-2xl max-sm:text-center">Escolha o dia da semana</h2>

      <div className="flex max-lg:flex-col flex-row justify-center items-center gap-2">
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "monday", nameDayPT: "Segunda-Feira" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Segunda-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Terça-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "wednesday", nameDayPT: "Quarta-Feira" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Quarta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "thursday", nameDayPT: "Quinta-Feira" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Quinta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "friday", nameDayPT: "Sexta-Feira" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Sexta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "saturday", nameDayPT: "Sábado" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Sábado
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface w-40"
          onClick={() => {
            setChosenDay({ nameDayEN: "sunday", nameDayPT: "Domingo" });
            setShowWeekDaysCard(false);
            setDayTimeSlotsCard(true);
          }}
        >
          Domingo
        </button>
      </div>
    </>
  );
}
