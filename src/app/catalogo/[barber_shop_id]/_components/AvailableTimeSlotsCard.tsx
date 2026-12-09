"use client";

import { createClient } from "@/lib/supabase/client";
import MiniScheduleCard from "./MiniScheduleCard";
import { useEffect, useState } from "react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import { IoMdArrowRoundBack } from "react-icons/io";
import { Button } from "@/components/ui/button";

interface ListTimesType {
  time_id: string;
  time: string;
  availability: "available" | "scheduled" | "unavailable";
}

export default function AvailableTimeSlotsCard({
  nameDayEn,
  nameDayPt,
  barberShopId,
  setShowCalendarCard,
  setShowAvailableTimeSlotsCard,
}: {
  nameDayEn: string | undefined;
  nameDayPt: string | undefined;
  barberShopId: string;
  setShowCalendarCard: (boolean: boolean) => void;
  setShowAvailableTimeSlotsCard: (boolean: boolean) => void;
}) {
  const [listTimes, setListTimes] = useState<ListTimesType[]>();
  const { setShowAppointmentSchedulingCard } = useBarberShopContext();

  useEffect(() => {
    async function getNewListTimes() {
      const supabase = createClient();

      const { data } = await supabase.auth.getUser();

      const isBarber = await supabase
        .from("users")
        .select("role")
        .eq("user_id", data.user?.id);

      if (
        !data.user?.id ||
        !isBarber.data ||
        isBarber?.data[0].role !== "barber" ||
        !nameDayEn
      ) {
        return;
      }

      const dataTimes = await supabase
        .from("times")
        .select("time_id, time, availability")
        .eq("barber_shop_id", barberShopId)
        .eq("barber_id", data.user?.id)
        .eq("availability_day", nameDayEn);

      if (dataTimes.data && dataTimes.data.length > 0) {
        setListTimes(dataTimes.data);
      }
    }

    getNewListTimes();
  }, [nameDayEn, barberShopId]);

  return (
    <>
      <div className="w-full h-full p-4">
        <div className="flex flex-row justify-between items-center w-full mb-4">
          <button
            onClick={() => {
              setShowCalendarCard(true);
              setShowAvailableTimeSlotsCard(false);
            }}
            className="cursor-pointer"
          >
            <IoMdArrowRoundBack className="text-3xl" />
          </button>
          <h2 className="text-2xl font-bold">
            Horários Disponíveis no(a){nameDayPt}
          </h2>
          <button
            onClick={() => setShowAppointmentSchedulingCard(false)}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl"></IoIosClose>
          </button>
        </div>
        <div className="flex flex-row justify-center items-center gap-3 mb-4"></div>
        <ul className="flex flex-row justify-center items-center flex-wrap gap-4">
          {listTimes && listTimes?.length > 0 ? (
            listTimes?.map((currentTime: ListTimesType) => (
              <MiniScheduleCard
                key={currentTime.time_id}
                status={currentTime.availability}
                time={currentTime.time}
                barberShopId={barberShopId}
                timeId={currentTime.time_id}
              ></MiniScheduleCard>
            ))
          ) : (
            <li className="text-2xl">Nenhum Horário cadastrado nesse dia</li>
          )}
        </ul>
      </div>
    </>
  );
}
