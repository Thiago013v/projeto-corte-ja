import { useContext } from "react";
import { UserAppointmentContext } from "../UserAppointmentContext";

export default function useUserAppointmentContext() {
  const response = useContext(UserAppointmentContext);

  if (!response) {
    throw new Error("[ERRO] Não se pode utilizar dados fora do PROVIDER");
  }

  const { setShowUserAppointmentCard, showUserAppointmentCard } = response;

  return {
    setShowUserAppointmentCard,
    showUserAppointmentCard,
  };
}
