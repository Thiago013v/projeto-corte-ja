"use client";

import "./globals.css";
import { Inter } from "next/font/google";
import Image from "next/image";
import logoCorteja from "../../public/logo-corteja.png";
import Link from "next/link";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import UserAppointmentContextProvider from "./UserAppointmentContext";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import UserAppointmentCard from "./_components/UserAppointmentCard";
import ToastCorteJaContextProvider from "./ToastCorteJaContext";
import NavbarDesktop from "./_components/NavbarDesktop";
import NavbarMobile from "./_components/NavbarMobile";

const inter = Inter({
  subsets: ["latin"],
});

export interface NotificationsType {
  notification_id: string;
  message: string | undefined;
  is_read: boolean;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<
    "autenticated" | "notAutenticated" | "initial"
  >("initial");
  const [isBarber, setIsBarber] = useState<boolean | undefined>(false);
  const [barberShopId, setBarberShopId] = useState<string>("");
  const [listMessages, setListMessages] = useState<
    NotificationsType[] | undefined
  >();
  const [notificationsIsNotRead, setNotificationsIsNotRead] =
    useState<boolean>(true);

  useEffect(() => {
    const supabase = createClient();

    let channel: ReturnType<typeof supabase.channel> | null = null;

    supabase.auth.onAuthStateChange(async () => {
      const { data } = await supabase.auth.getUser();
      setListMessages([]);

      if (!data || !data?.user) {
        setUser("notAutenticated");
        setIsBarber(false);
        setBarberShopId("");
      } else {
        setUser("autenticated");

        if (data?.user.user_metadata?.role === "barber") {
          setIsBarber(true);
        } else {
          setIsBarber(false);
        }

        const barberShop = await supabase
          .from("barber_shop")
          .select("barber_shop_id")
          .eq("barber_id", data?.user.id);

        if (barberShop.data && barberShop.data.length > 0) {
          setBarberShopId(barberShop.data[0].barber_shop_id);
        }
      }
    });

    async function createChannelAndGetNotifications() {
      const { data } = await supabase.auth.getUser();

      const notificationsList = await supabase
        .from("notifications")
        .select("notification_id, message, is_read")
        .eq("user_id", data.user?.id);

      console.log(notificationsList);
      if (notificationsList.data && notificationsList.data?.length > 0) {
        const newListMessages: NotificationsType[] = [];

        notificationsList.data.forEach((currentNotification) => {
          newListMessages.push({
            notification_id: currentNotification.notification_id,
            is_read: currentNotification.is_read,
            message: currentNotification.message,
          });

          if (!currentNotification.is_read) {
            setNotificationsIsNotRead(false);
          }
        });

        setListMessages(newListMessages);
      }

      channel = supabase
        .channel("channel_notifications")
        .on<NotificationsType>(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "notifications",
            filter: `user_id=eq.${data.user?.id}`,
          },
          (payload) => {
            setNotificationsIsNotRead(false);

            setListMessages((prev) => prev?.concat(payload.new));
          },
        )
        .subscribe();
    }

    return () => {
      createChannelAndGetNotifications();
      if (channel) supabase.removeChannel(channel);
    };
  }, []);

  return (
    <ToastCorteJaContextProvider>
      <UserAppointmentContextProvider>
        <html suppressHydrationWarning className={inter.className}>
          <body suppressHydrationWarning>
            <div
              className="min-h-svh grid grid-cols-[1fr] 
          sm:grid-rows-[115.517px_1fr] md:grid-rows-[91.5167px_1fr]"
            >
              {!isBarber && <UserAppointmentCard></UserAppointmentCard>}

              <header className="flex flex-row max-sm:flex-row justify-between items-center bg-surface pl-4 pr-4 pt-2 shadow-md sticky top-0 z-1">
                <Link href="/">
                  <Image
                    src={logoCorteja}
                    alt="Logo Cortejá"
                    loading="eager"
                    className="w-37.5"
                  ></Image>
                </Link>

                <nav>
                  <NavbarDesktop
                    barberShopId={barberShopId}
                    isBarber={isBarber ?? false}
                    listMessages={listMessages}
                    notificationsIsNotRead={notificationsIsNotRead}
                    setListMessages={setListMessages}
                    setNotificationsIsNotRead={setNotificationsIsNotRead}
                    user={user}
                  ></NavbarDesktop>
                  <NavbarMobile
                    barberShopId={barberShopId}
                    isBarber={isBarber ?? false}
                    listMessages={listMessages}
                    notificationsIsNotRead={notificationsIsNotRead}
                    setListMessages={setListMessages}
                    setNotificationsIsNotRead={setNotificationsIsNotRead}
                    user={user}
                  ></NavbarMobile>
                </nav>
              </header>

              <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
            </div>
          </body>
        </html>
      </UserAppointmentContextProvider>
    </ToastCorteJaContextProvider>
  );
}
