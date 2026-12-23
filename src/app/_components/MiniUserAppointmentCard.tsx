"use client";

import { UserAppointmentType } from "../_type/UserAppointmentsType";
import { deleteUserAppointment } from "@/lib/supabase/user";
import useToastCorteJaContext from "../_hooks/useToastCorteJaContext";

export default function MiniUserAppointmentCard({
  schedulingdId,
  barberShopId,
  barberId,
  customerName,
  dateFormatted,
  timeFormatted,
  userAppointmentList,
  setUserAppointmentList,
}: {
  schedulingdId: string;
  barberShopId: string;
  barberId: string;
  customerName: string;
  dateFormatted: string;
  timeFormatted: string;
  userAppointmentList: UserAppointmentType[];
  setUserAppointmentList: (userAppointmentList: UserAppointmentType[]) => void;
}) {
  const { setIsError, setIsSucess, setMessage, setShowToastCorteJa } =
    useToastCorteJaContext();

  return (
    <div className="flex flex-row justify-center items-center gap-3  p-2 border-secondary border-2 rounded-md">
      Você tem um corte agendado para o dia {dateFormatted} às {timeFormatted}
      <button
        className="bg-red-500 text-white p-1 cursor-pointer rounded-md hover:bg-red-700"
        onClick={async () => {
          const error = await deleteUserAppointment(
            schedulingdId,
            barberShopId,
            barberId,
            customerName,
            dateFormatted,
            timeFormatted,
          );

          if (error) {
            setIsError(true);
            setMessage(
              "Não foi possível desmarcar o horário, tente novamente.",
            );
            setShowToastCorteJa(true);
            return;
          }

          setIsSucess(true);
          setMessage("Horário desmarcado");
          setShowToastCorteJa(true);
          setUserAppointmentList(
            userAppointmentList.filter(
              (currentAppointment) =>
                currentAppointment.schedulingdId !== schedulingdId,
            ),
          );
        }}
      >
        Desmarcar
      </button>
    </div>
  );
}
