"use client";

import { createClient } from "@/lib/supabase/client";
import MiniScheduleCard from "./MiniScheduleCard";
import { useEffect, useState } from "react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import { IoMdArrowRoundBack } from "react-icons/io";
import { DateScheduleType } from "./AppointmentSchedulingCard";

interface ListTimesType {
  time_id: string;
  time: string;
  availability: "available" | "scheduled";
  day: number | undefined;
  month: number | undefined;
  year: number | undefined;
}

export default function AvailableTimeSlotsCard({
  nameDayEn,
  nameDayPt,
  barberShopId,
  setShowCalendarCard,
  setShowAvailableTimeSlotsCard,
  setShowConfirmCutCard,
  showConfirmCutCard,
  setDateSchedule,
  dateSchedule,
}: {
  nameDayEn: string | undefined;
  nameDayPt: string | undefined;
  barberShopId: string;
  setShowCalendarCard: (boolean: boolean) => void;
  setShowAvailableTimeSlotsCard: (boolean: boolean) => void;
  setShowConfirmCutCard: (boolean: boolean) => void;
  showConfirmCutCard: boolean;
  setDateSchedule: (newDate: DateScheduleType) => void;
  dateSchedule: DateScheduleType | undefined;
}) {
  const { setShowAppointmentSchedulingCard } = useBarberShopContext();
  const [listTimes, setListTimes] = useState<ListTimesType[]>();
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    async function getNewListTimes() {
      if (!nameDayEn || dateSchedule?.hour) {
        return;
      }

      const supabase = createClient();

      const time = await supabase
        .from("times")
        .select("time_id, time")
        .eq("barber_shop_id", barberShopId)
        .eq("availability_day", nameDayEn);

      const day = dateSchedule?.day;
      const month = dateSchedule?.month;
      const year = dateSchedule?.year;

      if (time.data && time.data.length > 0) {
        const AppointmentScheduled = await supabase
          .from("scheduling")
          .select("scheduled_time")
          .eq("barber_shop_id", barberShopId);

        const appointmentTimeSlots: ListTimesType[] = [];

        if (AppointmentScheduled.data && AppointmentScheduled.data.length > 0) {
          time.data.forEach(
            (currentTime: { time: string; time_id: string }) => {
              let isSameDateAndAppointment = false;

              AppointmentScheduled.data.forEach(
                (currentScheduled: { scheduled_time: string }) => {
                  const DateToCompare = new Date(
                    currentScheduled.scheduled_time,
                  ).toLocaleDateString("pt-BR", {
                    day: "numeric",
                    month: "numeric",
                    year: "numeric",
                  });

                  if (
                    DateToCompare === dateSchedule?.date &&
                    currentScheduled.scheduled_time.slice(11) ===
                      currentTime.time
                  ) {
                    isSameDateAndAppointment = true;
                  }
                },
              );

              if (isSameDateAndAppointment) {
                appointmentTimeSlots.push({
                  time: currentTime.time,
                  time_id: currentTime.time_id,
                  availability: "scheduled",
                  day: dateSchedule?.day,
                  month: dateSchedule?.month,
                  year: dateSchedule?.year,
                });
              } else {
                appointmentTimeSlots.push({
                  time: currentTime.time,
                  time_id: currentTime.time_id,
                  availability: "available",
                  day: dateSchedule?.day,
                  month: dateSchedule?.month,
                  year: dateSchedule?.year,
                });
              }
            },
          );

          setListTimes(appointmentTimeSlots);
        } else {
          if (time.error) {
            setIsError(true);
            return;
          }

          time.data.forEach(
            (currentTime: { time_id: string; time: string }) => {
              appointmentTimeSlots.push({
                time_id: currentTime.time_id,
                time: currentTime.time,
                availability: "available",
                day: day,
                month: month,
                year: year,
              });
            },
          );

          setListTimes(appointmentTimeSlots);
        }

        setDateSchedule({
          day: day,
          month: month,
          year: year,
          hour: time.data[0].time.slice(0, 5),
        });
      }
    }

    getNewListTimes();
  }, [nameDayEn, barberShopId, setDateSchedule, dateSchedule]);

  return (
    <>
      <div
        className={`w-full h-full ${showConfirmCutCard && "blur-md brightness-50 pointer-events-none select-none"}`}
      >
        <div className="w-full h-full p-4">
          <button
            onClick={() => {
              setShowCalendarCard(true);
              setShowAvailableTimeSlotsCard(false);
            }}
            className="cursor-pointer top-2 absolute left-2"
          >
            <IoMdArrowRoundBack className="text-3xl" />
          </button>
          <button
            onClick={() => setShowAppointmentSchedulingCard(false)}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
          </button>
          <h2 className="text-center text-2xl mb-4">
            {nameDayPt} - Horários disponíveis
          </h2>
          <div className="flex flex-row justify-center items-center gap-3 mb-4"></div>
          <ul className="flex flex-row justify-center items-center flex-wrap gap-4">
            {listTimes && listTimes?.length > 0 ? (
              listTimes?.map((currentTime: ListTimesType) => (
                <MiniScheduleCard
                  key={currentTime.time_id}
                  time={currentTime.time}
                  status={currentTime.availability}
                  barberShopId={barberShopId}
                  timeId={currentTime.time_id}
                  shouldScheduleCut={true}
                  setShowConfirmCutCard={setShowConfirmCutCard}
                  setDateSchedule={setDateSchedule}
                  day={currentTime?.day}
                  hour={currentTime?.time}
                  month={currentTime?.month}
                  year={currentTime?.year}
                ></MiniScheduleCard>
              ))
            ) : isError ? (
              <li className="text-2xl text-red-500">
                Ocorreu um erro, tente novamente
              </li>
            ) : (
              <li className="text-2xl">Nenhum Horário cadastrado nesse dia</li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}
