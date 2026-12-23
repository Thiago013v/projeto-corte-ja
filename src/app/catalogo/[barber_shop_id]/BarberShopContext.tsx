"use client";

import { createContext } from "react";
import { useState } from "react";

interface InfoConfirmEditOrDeleteTimeCardType {
  timeId?: string;
  barberShopId?: string;
  userId?: string | undefined;
  editOrDelete?: "edit" | "delete";
}

interface BarberShopContextType {
  showScheduleCard: boolean;
  setShowScheduleCard: (boolean: boolean) => void;
  showEditDescriptionCard: boolean;
  setShowEditDescriptionCard: (boolean: boolean) => void;
  showEditAddressCard: boolean;
  setShowEditAddressCard: (boolean: boolean) => void;
  showBarberShopScheduleCard: boolean;
  setShowBarberShopScheduleCard: (boolean: boolean) => void;
  showEditScheduleCard: boolean;
  setShowEditScheduleCard: (boolean: boolean) => void;
  InfoConfirmEditOrDeleteTimeCard:
    | InfoConfirmEditOrDeleteTimeCardType
    | undefined;
  setInfoConfirmEditOrDeleteTimeCard: (
    infoDeleteTime: InfoConfirmEditOrDeleteTimeCardType,
  ) => void;
  showAppointmentSchedulingCard: boolean;
  setShowAppointmentSchedulingCard: (boolean: boolean) => void;
  showEditBannerBarberShop: boolean;
  setShowEditBannerBarberShop: (boolean: boolean) => void;
  showBarberAppointmentsCard: boolean;
  setShowBarberAppointmentsCard: (boolea: boolean) => void;
}

export const BarberShopContext = createContext<BarberShopContextType | null>(
  null,
);

export default function BarberShopContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showScheduleCard, setShowScheduleCard] = useState<boolean>(false);
  const [showEditDescriptionCard, setShowEditDescriptionCard] =
    useState<boolean>(false);
  const [showEditAddressCard, setShowEditAddressCard] =
    useState<boolean>(false);
  const [showBarberShopScheduleCard, setShowBarberShopScheduleCard] =
    useState<boolean>(false);
  const [showEditScheduleCard, setShowEditScheduleCard] =
    useState<boolean>(false);
  const [InfoConfirmEditOrDeleteTimeCard, setInfoConfirmEditOrDeleteTimeCard] =
    useState<InfoConfirmEditOrDeleteTimeCardType | undefined>({});
  const [showAppointmentSchedulingCard, setShowAppointmentSchedulingCard] =
    useState<boolean>(false);
  const [showEditBannerBarberShop, setShowEditBannerBarberShop] =
    useState<boolean>(false);
  const [showBarberAppointmentsCard, setShowBarberAppointmentsCard] =
    useState<boolean>(false);

  return (
    <BarberShopContext.Provider
      value={{
        setShowScheduleCard,
        showScheduleCard,
        showEditDescriptionCard,
        setShowEditDescriptionCard,
        showEditAddressCard,
        setShowEditAddressCard,
        showBarberShopScheduleCard,
        setShowBarberShopScheduleCard,
        showEditScheduleCard,
        setShowEditScheduleCard,
        InfoConfirmEditOrDeleteTimeCard,
        setInfoConfirmEditOrDeleteTimeCard,
        showAppointmentSchedulingCard,
        setShowAppointmentSchedulingCard,
        setShowEditBannerBarberShop,
        showEditBannerBarberShop,
        showBarberAppointmentsCard,
        setShowBarberAppointmentsCard,
      }}
    >
      {children}
    </BarberShopContext.Provider>
  );
}
