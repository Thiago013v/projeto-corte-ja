"use client";

import useBarberShopContext from "../_hooks/useBarberShopContext";
import { createClient } from "@/lib/supabase/client";

export default function MiniScheduleCard({
  timeId,
  barberShopId,
  time,
  status,
  editOrDelete,
  setShowEditOrDeleteTimeCard,
}: {
  time: string;
  status: "available" | "scheduled" | "unavailable";
  editOrDelete?: "edit" | "delete" | undefined;
  timeId?: string;
  barberShopId?: string;
  setShowEditOrDeleteTimeCard?: (boolean: boolean) => void;
}) {
  const { setInfoConfirmEditOrDeleteTimeCard } = useBarberShopContext();

  const statusSchedule =
    status === "available"
      ? "Disponível"
      : status === "scheduled"
      ? "Agendado"
      : "Indisponível";

  return (
    <button
      className={`flex flex-col justify-center items-center ${
        editOrDelete === "delete"
          ? "hover:bg-red-300 hover:brightness-50"
          : "hover:bg-secondary"
      } bg-zinc-300 w-30 rounded-lg cursor-pointer`}
      onClick={async () => {
        const supabase = createClient();

        const { data } = await supabase.auth.getUser();

        if (editOrDelete === "delete") {
          setInfoConfirmEditOrDeleteTimeCard({
            timeId: timeId,
            barberShopId: barberShopId,
            userId: data?.user?.id,
            editOrDelete: "delete",
          });

          if (setShowEditOrDeleteTimeCard) {
            setShowEditOrDeleteTimeCard(true);
          }

          return;
        } else {
          setInfoConfirmEditOrDeleteTimeCard({
            timeId: timeId,
            barberShopId: barberShopId,
            userId: data.user?.id,
            editOrDelete: "edit",
          });

          if (setShowEditOrDeleteTimeCard) {
            setShowEditOrDeleteTimeCard(true);
          }

          return;
        }
      }}
    >
      <div className="p-1 text-[1.1rem]">{time.slice(0, 5)}</div>
      <div
        className={`text-[0.8rem] font-bold w-full text-center rounded-bl-md rounded-br-md ${
          status === "available"
            ? "bg-green-500"
            : status === "unavailable"
            ? "bg-red-500"
            : "bg-zinc-400"
        }`}
      >
        {statusSchedule}
      </div>
    </button>
  );
}
