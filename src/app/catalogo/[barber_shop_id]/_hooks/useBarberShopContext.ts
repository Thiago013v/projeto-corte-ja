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
  };
}
