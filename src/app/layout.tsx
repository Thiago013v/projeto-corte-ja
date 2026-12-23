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
import { IoIosNotifications } from "react-icons/io";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteNotification } from "@/lib/supabase/notifications";
import { readNotification } from "@/lib/supabase/notifications";
import UserAppointmentCard from "./_components/UserAppointmentCard";
import ButtonShowAppointments from "./_components/ButtonShowAppointments";
import { redirect } from "next/navigation";
import ToastCorteJaContextProvider from "./ToastCorteJaContext";

const inter = Inter({
  subsets: ["latin"],
});

interface NotificationsType {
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

              <header className="flex flex-col sm:flex-row justify-between items-center bg-surface pl-4 pr-4 pb-2 pt-2 shadow-md sticky top-0">
                <Link href="/">
                  <Image
                    src={logoCorteja}
                    alt="Logo Cortejá"
                    loading="eager"
                    className="w-37.5"
                  ></Image>
                </Link>

                <nav>
                  <ul
                    className={`flex flex-row ${
                      isBarber && "flex-wrap"
                    } justify-center items-center gap-8`}
                  >
                    <li>
                      <Link
                        href="/"
                        className="hover:underline hover:underline-offset-1 text-[14px] sm:text-[1.1rem]"
                      >
                        Página Inicial
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/catalogo"
                        className="hover:underline hover:underline-offset-1 text-[15px] sm:text-[1.1rem]"
                      >
                        Catálogo
                      </Link>
                    </li>
                    {user === "autenticated" &&
                    isBarber &&
                    barberShopId === "" ? (
                      <li>
                        <Link
                          href={"/cadastro-barbearia"}
                          className="bg-secondary p-2 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem]"
                        >
                          Cadastrar Barbearia
                        </Link>
                      </li>
                    ) : (
                      user === "autenticated" &&
                      isBarber &&
                      barberShopId && (
                        <li>
                          <Link
                            href={`/catalogo/${barberShopId}`}
                            className="bg-secondary p-2 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem]"
                          >
                            Acessar Barbearia
                          </Link>
                        </li>
                      )
                    )}
                    {user === "autenticated" && !isBarber && (
                      <li>
                        <ButtonShowAppointments></ButtonShowAppointments>
                      </li>
                    )}
                    {user === "autenticated" && (
                      <li>
                        <button
                          className="bg-secondary pt-1.5 pb-1.5 pr-8 pl-8 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer"
                          onClick={async () => {
                            const supabase = createClient();

                            await supabase.auth.signOut();

                            redirect("/");
                          }}
                        >
                          Sair
                        </button>
                      </li>
                    )}
                    {user === "notAutenticated" && (
                      <li>
                        <Link
                          href="/cadastro-usuario"
                          className="bg-secondary p-2 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem]"
                        >
                          Cadastre-se
                        </Link>
                      </li>
                    )}
                    {user === "notAutenticated" && (
                      <li>
                        <Link
                          href="/login"
                          className="bg-secondary p-2 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem]"
                        >
                          Login
                        </Link>
                      </li>
                    )}

                    {user === "autenticated" && (
                      <li>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <button
                                className="cursor-pointer z-1000000"
                                onClick={async () => {
                                  if (listMessages) {
                                    setNotificationsIsNotRead(true);

                                    for (
                                      let i = 0;
                                      i < listMessages.length;
                                      i++
                                    ) {
                                      if (!listMessages[i].is_read) {
                                        await readNotification(
                                          listMessages[i].notification_id,
                                        );
                                      }
                                    }
                                  }
                                }}
                              >
                                <IoIosNotifications className="text-4xl text-secondary"></IoIosNotifications>
                                {!notificationsIsNotRead && (
                                  <div className="bg-red-500 w-5 h-5 top-5 right-4 absolute rounded-full"></div>
                                )}
                              </button>
                            }
                          >
                            Open
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-surface z-1000 w-full">
                            <DropdownMenuGroup>
                              <DropdownMenuLabel className="text-2xl text-center">
                                Suas Notificações
                              </DropdownMenuLabel>
                              {listMessages ? (
                                listMessages?.map(
                                  (currentNotification: NotificationsType) => (
                                    <DropdownMenuItem
                                      className="flex flex-row justify-between items-center"
                                      key={currentNotification.notification_id}
                                    >
                                      <p>{currentNotification.message}</p>

                                      <button
                                        className="bg-red-500 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer"
                                        onClick={async () => {
                                          await deleteNotification(
                                            currentNotification.notification_id,
                                          );

                                          setListMessages((prev) =>
                                            prev?.filter(
                                              (
                                                currentMessage: NotificationsType,
                                              ) =>
                                                currentMessage.notification_id !==
                                                currentNotification.notification_id,
                                            ),
                                          );
                                        }}
                                      >
                                        Excluir
                                      </button>
                                    </DropdownMenuItem>
                                  ),
                                )
                              ) : (
                                <DropdownMenuItem className="flex flex-row justify-center items-center">
                                  <p>Nenhuma Notificação</p>
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </li>
                    )}
                  </ul>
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
