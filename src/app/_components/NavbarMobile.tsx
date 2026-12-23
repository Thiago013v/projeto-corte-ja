"use client";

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
import { redirect } from "next/navigation";
import ButtonShowAppointments from "../_components/ButtonShowAppointments";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { NotificationsType } from "../layout";
import { IoMdMenu } from "react-icons/io";
import { useState } from "react";

export default function NavbarMobile({
  isBarber,
  barberShopId,
  user,
  listMessages,
  setListMessages,
  notificationsIsNotRead,
  setNotificationsIsNotRead,
}: {
  isBarber: boolean;
  barberShopId: string;
  user: "autenticated" | "notAutenticated" | "initial";
  listMessages: NotificationsType[] | undefined;
  setListMessages: React.Dispatch<
    React.SetStateAction<NotificationsType[] | undefined>
  >;
  notificationsIsNotRead: boolean;
  setNotificationsIsNotRead: (boolean: boolean) => void;
}) {
  const [showMenu, setShowMenu] = useState<boolean>(false);

  return (
    <div className="max-sm:block md:hidden flex flex-row justify-center items-center">
      <div className="flex flex-row justify-center items-center gap-2">
        {user === "autenticated" && (
          <li className="flex flex-col justify-center items-center w-full cursor-pointer list-none mb-4 ">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    className="cursor-pointer"
                    onClick={async () => {
                      if (listMessages) {
                        setNotificationsIsNotRead(true);
                        for (let i = 0; i < listMessages.length; i++) {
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
                      <div
                        className={`bg-red-500 w-5 h-5 ${showMenu ? "top-1 right-32" : "bottom-12 right-11"} absolute rounded-full`}
                      ></div>
                    )}
                  </button>
                }
              >
                Open
              </DropdownMenuTrigger>
              <DropdownMenuContent className="flex flex-col justify-center items-center bg-surface z-1000 w-full">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="text-2xl text-center">
                    Suas Notificações
                  </DropdownMenuLabel>
                  {listMessages ? (
                    listMessages?.map(
                      (currentNotification: NotificationsType) => (
                        <DropdownMenuItem
                          className="flex flex-row justify-between items-center z-10000"
                          key={currentNotification.notification_id}
                        >
                          <p>{currentNotification.message}</p>
                          <button
                            className="bg-red-500 text-white p-2 rounded-md hover:bg-red-700 cursor-pointer  z-10000"
                            onClick={async () => {
                              await deleteNotification(
                                currentNotification.notification_id,
                              );
                              setListMessages((prev) =>
                                prev?.filter(
                                  (currentMessage: NotificationsType) =>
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
        <button
          className="flex flex-row justify-center items-center w-full cursor-pointer mb-4"
          onClick={() => setShowMenu(!showMenu)}
        >
          <IoMdMenu className="text-2xl"></IoMdMenu>
        </button>
      </div>

      {showMenu && (
        <ul
          className={`flex flex-col gap-6 justify-center items-center bg-white w-full`}
        >
          <li className="w-full text-center">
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
          {user === "autenticated" && isBarber && barberShopId === "" ? (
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
        </ul>
      )}
    </div>
  );
}
