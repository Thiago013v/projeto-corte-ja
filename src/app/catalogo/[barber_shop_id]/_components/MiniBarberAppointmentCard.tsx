"use client";

import { deleteAppointment } from "@/lib/supabase/barberShop";
import { BarberAppointmentsType } from "./type/BarberAppointmentsType";

export default function MiniBarberAppointmentCard({
  schedulingdId,
  barberShopId,
  customerId,
  customerName,
  dateFormated,
  timeFormated,
  barberAppointmentsList,
  setBarberAppointmentsList,
}: {
  schedulingdId: string;
  barberShopId: string;
  customerId: string;
  customerName: string;
  dateFormated: string;
  timeFormated: string;
  barberAppointmentsList: BarberAppointmentsType[];
  setBarberAppointmentsList: (
    BarberAppointmentsList: BarberAppointmentsType[],
  ) => void;
}) {
  return (
    <div className="flex flex-row justify-center items-center gap-3  p-2 border-secondary border-2 rounded-md">
      {customerName} agendou um corte para o dia {dateFormated} às{" "}
      {timeFormated}
      <button
        className="bg-red-500 text-white p-1 cursor-pointer rounded-md hover:bg-red-700"
        onClick={async () => {
          await deleteAppointment(
            schedulingdId,
            barberShopId,
            customerId,
            dateFormated,
            timeFormated,
          );

          setBarberAppointmentsList(
            barberAppointmentsList.filter(
              (currentAppointment: BarberAppointmentsType) =>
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
