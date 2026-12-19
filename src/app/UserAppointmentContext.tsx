"use client";

import React, { createContext } from "react";
import { useState } from "react";

interface UserAppointmentContextType {
  showUserAppointmentCard: boolean;
  setShowUserAppointmentCard: (boolean: boolean) => void;
}

export const UserAppointmentContext =
  createContext<UserAppointmentContextType | null>(null);

export default function UserAppointmentContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showUserAppointmentCard, setShowUserAppointmentCard] =
    useState<boolean>(false);

  return (
    <UserAppointmentContext.Provider
      value={{ showUserAppointmentCard, setShowUserAppointmentCard }}
    >
      {children}
    </UserAppointmentContext.Provider>
  );
}
