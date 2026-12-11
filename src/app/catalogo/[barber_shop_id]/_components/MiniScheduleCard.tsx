/* RESOLVER PROBLEMA NO BANCO DE DADOS À RESPEITO SOBRE A DISPONIBILIDADE DOS HORÁRIOS */

/*

EXEMPLO DO PROBLEMA: 

USUÁRIO A MARCA CORTE NA SEGUNDA - 17:00. HORÁRIO 17:00 FICA INDISPONÍVEL NESSE DIA.
USUÁRIO B MARCA CORTE NA SEGUNDA SEGUINTE - 17:00. ERRO. USUÁRIO B NÃO CONSEGUE MARCAR CORTE PQ O HORÁRIO 17:00 ESTÁ INDISPONÍVEL.

PRECISO FAZER COM QUE SOMENTE O HORÁRIO DE UM DIA ESPECÍFICO SEJA UNAVAILABLE


*/

"use client";

import useBarberShopContext from "../_hooks/useBarberShopContext";
import { createClient } from "@/lib/supabase/client";
import { DateScheduleType } from "./AppointmentSchedulingCard";

export default function MiniScheduleCard({
  timeId,
  barberShopId,
  time,
  status,
  editOrDelete,
  setShowEditOrDeleteTimeCard,
  shouldScheduleCut,
  setShowConfirmCutCard,
  setDateSchedule,
  day,
  month,
  year,
  hour,
}: {
  time: string;
  status: "available" | "scheduled";
  editOrDelete?: "edit" | "delete" | undefined;
  timeId?: string;
  barberShopId?: string;
  shouldScheduleCut?: boolean;
  setShowEditOrDeleteTimeCard?: (boolean: boolean) => void;
  setShowConfirmCutCard?: (boolean: boolean) => void;
  setDateSchedule: (dateSchedule: DateScheduleType) => void;
  day: number | undefined;
  month: number | undefined;
  year: number | undefined;
  hour: string;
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
          : editOrDelete === "edit"
            ? "hover:bg-secondary"
            : "hover:bg-zinc-400"
      } bg-zinc-300 w-30 rounded-lg cursor-pointer`}
      onClick={async () => {
        const supabase = createClient();

        const { data } = await supabase.auth.getUser();

        console.log(day, month, year, hour);

        if (
          shouldScheduleCut &&
          setShowConfirmCutCard &&
          day &&
          month &&
          year &&
          hour
        ) {
          if (status === "available") {
            setDateSchedule({
              day: day,
              month: month,
              year: year,
              hour: hour,
              timeId: timeId,
            });
            setShowConfirmCutCard(true);
          }
          return;
        }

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
          status === "available" ? "bg-green-500" : "bg-zinc-400"
        }`}
      >
        {statusSchedule}
      </div>
    </button>
  );
}
