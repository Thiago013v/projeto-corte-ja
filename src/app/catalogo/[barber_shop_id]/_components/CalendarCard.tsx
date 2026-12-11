import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { IoIosClose } from "react-icons/io";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { Dayjs } from "dayjs";
import { DateScheduleType } from "./AppointmentSchedulingCard";

export default function CalendarCard({
  setShowCalendarCard,
  setShowAvailableTimeSlotsCard,
  setChosenDay,
  setDateSchedule,
}: {
  setShowCalendarCard: (boolean: boolean) => void;
  setShowAvailableTimeSlotsCard: (boolean: boolean) => void;
  setChosenDay: (chosenDay: { nameDayEN: string; nameDayPT: string }) => void;
  setDateSchedule: (newDate: DateScheduleType) => void;
}) {
  const [newDate, setNewDate] = useState<Dayjs | null>(null);
  const { setShowAppointmentSchedulingCard } = useBarberShopContext();

  useEffect(() => {
    async function getCurrentDate() {
      const date = new Date();

      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();

      setNewDate(dayjs(`${year}-${month}-${day}`));
    }

    getCurrentDate();
  }, []);

  return (
    <div className="flex flex-col juystify-center items-center w-full">
      <h2 className="text-2xl font-bold mb-4 mt-4">Escolha o dia do corte</h2>
      <button
        onClick={() => setShowAppointmentSchedulingCard(false)}
        className="cursor-pointer"
      >
        <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
      </button>

      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          value={newDate}
          onChange={(newValue) => {
            setNewDate(newValue);
          }}
        ></DateCalendar>
      </LocalizationProvider>

      <button
        className="p-2 bg-secondary hover:bg-hover-secondary rounded-lg text-surface mt-4 w-full font-bold cursor-pointer"
        onClick={() => {
          setShowCalendarCard(false);
          setShowAvailableTimeSlotsCard(true);

          if (newDate) {
            const dayWeek = newDate?.day();
            const day = newDate?.date();
            const month = newDate?.month() + 1;
            const year = newDate?.year();
            const date = newDate.toDate().toLocaleDateString("pt-BR", {
              day: "numeric",
              month: "numeric",
              year: "numeric",
            });

            setDateSchedule({ day: day, month: month, year: year, date: date });

            if (dayWeek === 0) {
              setChosenDay({
                nameDayEN: "sunday",
                nameDayPT: "Domingo",
              });
            } else if (dayWeek === 1) {
              setChosenDay({
                nameDayEN: "monday",
                nameDayPT: "Segunda-Feira",
              });
            } else if (dayWeek === 2) {
              setChosenDay({
                nameDayEN: "tuesday",
                nameDayPT: "Terça-Feira",
              });
            } else if (dayWeek === 3) {
              setChosenDay({
                nameDayEN: "wednesday",
                nameDayPT: "Quarta-Feira",
              });
            } else if (dayWeek === 4) {
              setChosenDay({
                nameDayEN: "thursday",
                nameDayPT: "Quinta-Feira",
              });
            } else if (dayWeek === 5) {
              setChosenDay({ nameDayEN: "friday", nameDayPT: "Sexta-Feira" });
            } else if (dayWeek === 6) {
              setChosenDay({ nameDayEN: "saturday", nameDayPT: "Sábado" });
            }
          }
        }}
      >
        Confirmar
      </button>
    </div>
  );
}
