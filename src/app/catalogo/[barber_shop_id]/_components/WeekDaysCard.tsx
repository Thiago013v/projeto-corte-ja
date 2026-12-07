"use client";

import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";

export default function WeekDaysCard({
  setChosenDay,
  setShowWeekDaysCard,
}: {
  setChosenDay: (chosenDay: { nameDayEN: string; nameDayPT: string }) => void;
  setShowWeekDaysCard: (boolean: boolean) => void;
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

      <h2 className="text-2xl">Escolha o dia da semana</h2>

      <div className="flex flex-row justify-center items-center gap-2">
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Segunda-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Terça-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Quarta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Quinta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Sexta-Feira
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Sábado
        </button>
        <button
          className="p-2 bg-secondary hover:bg-hover-secondary cursor-pointer rounded-lg text-surface"
          onClick={() => {
            setChosenDay({ nameDayEN: "tuesday", nameDayPT: "Terça-Feira" });
            setShowWeekDaysCard(false);
          }}
        >
          Domingo
        </button>
      </div>
    </>
  );
}
