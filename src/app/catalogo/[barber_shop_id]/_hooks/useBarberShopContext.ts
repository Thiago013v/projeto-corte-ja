import { useContext } from "react";
import { BarberShopContext } from "../BarberShopContext";

export default function useBarberShopContext() {
  const response = useContext(BarberShopContext);

  if (!response) {
    throw new Error(
      "ERRO: Não pode utilizar dados do Provedor fora do Provedor",
    );
  }

  const {
    setShowScheduleCard,
    showScheduleCard,
    setShowEditDescriptionCard,
    showEditDescriptionCard,
    setShowEditAddressCard,
    setShowBarberShopScheduleCard,
    showEditAddressCard,
    showBarberShopScheduleCard,
    setShowEditScheduleCard,
    showEditScheduleCard,
    setInfoConfirmEditOrDeleteTimeCard,
    InfoConfirmEditOrDeleteTimeCard,
    setShowAppointmentSchedulingCard,
    showAppointmentSchedulingCard,
    setShowEditBannerBarberShop,
    showEditBannerBarberShop,
    setShowBarberAppointmentsCard,
    showBarberAppointmentsCard,
  } = response;

  return {
    setShowScheduleCard,
    showScheduleCard,
    setShowEditDescriptionCard,
    showEditDescriptionCard,
    setShowEditAddressCard,
    showEditAddressCard,
    showBarberShopScheduleCard,
    setShowBarberShopScheduleCard,
    setShowEditScheduleCard,
    showEditScheduleCard,
    InfoConfirmEditOrDeleteTimeCard,
    setInfoConfirmEditOrDeleteTimeCard,
    showAppointmentSchedulingCard,
    setShowAppointmentSchedulingCard,
    showEditBannerBarberShop,
    setShowEditBannerBarberShop,
    showBarberAppointmentsCard,
    setShowBarberAppointmentsCard,
  };
}
