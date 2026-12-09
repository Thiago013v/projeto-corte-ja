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

export default function DayTimeSlotsCard({
  nameDayEn,
  nameDayPt,
  barberShopId,
  setShowWeekDaysCard,
  setShowDayTimeSlotsCard,
  showEditOrDeleteTimeCard,
  setShowEditOrDeleteTimeCard,
}: {
  nameDayEn: string | undefined;
  nameDayPt: string | undefined;
  barberShopId: string;
  setShowWeekDaysCard: (boolean: boolean) => void;
  setShowDayTimeSlotsCard: (boolean: boolean) => void;
  showEditOrDeleteTimeCard: boolean;
  setShowEditOrDeleteTimeCard: (boolean: boolean) => void;
}) {
  const [listTimes, setListTimes] = useState<ListTimesType[]>();
  const { setShowEditScheduleCard } = useBarberShopContext();
  const [editOrDelete, setEditOrDelete] = useState<"edit" | "delete">();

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
      <div
        className={`${
          showEditOrDeleteTimeCard &&
          "blur-md brightness-50 pointer-events-none select-none"
        } w-full h-full`}
      >
        <div className="flex flex-row justify-between items-center w-full mb-4">
          <button
            onClick={() => {
              setShowWeekDaysCard(true);
              setShowDayTimeSlotsCard(false);
            }}
            className="cursor-pointer"
          >
            <IoMdArrowRoundBack className="text-3xl" />
          </button>
          <h2 className="text-2xl font-bold">{nameDayPt}</h2>
          <button
            onClick={() => setShowEditScheduleCard(false)}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl"></IoIosClose>
          </button>
        </div>
        <div className="flex flex-row justify-center items-center gap-3 mb-4">
          <Button
            className={`p-2 text-[1.1rem] ${
              editOrDelete === "edit"
                ? "bg-hover-secondary hover:bg-secondary"
                : "bg-secondary hover:bg-hover-secondary"
            } cursor-pointer rounded-lg text-surface`}
            onClick={() => setEditOrDelete("edit")}
          >
            Editar
          </Button>
          <Button
            className={`p-2 text-[1.1rem] ${
              editOrDelete === "delete"
                ? "bg-red-700 hover:bg-red-500"
                : "bg-red-500 hover:bg-red-700"
            } cursor-pointer rounded-lg text-surface`}
            onClick={() => setEditOrDelete("delete")}
          >
            Excluir
          </Button>
        </div>
        <ul className="flex flex-row justify-center items-center flex-wrap gap-4">
          {listTimes && listTimes?.length > 0 ? (
            listTimes?.map((currentTime: ListTimesType) => (
              <MiniScheduleCard
                key={currentTime.time_id}
                status={currentTime.availability}
                time={currentTime.time}
                editOrDelete={editOrDelete}
                barberShopId={barberShopId}
                timeId={currentTime.time_id}
                setShowEditOrDeleteTimeCard={setShowEditOrDeleteTimeCard}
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
