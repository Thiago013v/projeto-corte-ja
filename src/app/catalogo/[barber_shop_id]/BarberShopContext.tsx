"use client";

import { createContext } from "react";
import { useState } from "react";

interface InfoConfirmDeleteTimeType {
  showConfirmDeleteTime: boolean;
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
  showConfirmDeleteTime: InfoConfirmDeleteTimeType | undefined;
  setShowConfirmDeleteTime: (infoDeleteTime: InfoConfirmDeleteTimeType) => void;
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
  const [showConfirmDeleteTime, setShowConfirmDeleteTime] = useState<
    InfoConfirmDeleteTimeType | undefined
  >({ showConfirmDeleteTime: false });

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
        showConfirmDeleteTime,
        setShowConfirmDeleteTime,
      }}
    >
      {children}
    </BarberShopContext.Provider>
  );
}
