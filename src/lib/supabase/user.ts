"use server";

import { createClient } from "./server";
import { UserAppointmentType } from "@/app/_type/UserAppointmentsType";
import { typeData } from "@/app/cadastro-usuario/_hooks/useCadaster";

export async function createUser(
  dataCadaster: typeData,
  role: "user" | "barber",
) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signUp({
    email: dataCadaster.email,
    password: dataCadaster.password,
    options: {
      emailRedirectTo: "https://projeto-corte-ja.vercel.app/catalogo",
      data: {
        full_name: dataCadaster.fullName,
        role: role,
        cpf: dataCadaster.cpf,
      },
    },
  });

  return error;
}

export async function verifyIsUserAuthenticated() {
  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();

  if (data?.claims) {
    return true;
  } else {
    return false;
  }
}

export async function getUserAppointments() {
  const supabase = await createClient();

  const claims = await supabase.auth.getClaims();

  if (!claims?.data?.claims) {
    return;
  }

  const { data } = await supabase.auth.getUser();

  const userFullName = await supabase
    .from("users")
    .select("full_name")
    .eq("user_id", data.user?.id);

  const appointments = await supabase
    .from("scheduling")
    .select("scheduling_id, barber_shop_id, scheduled_time")
    .eq("user_id", data.user?.id);

  if (
    appointments.data &&
    appointments.data.length > 0 &&
    userFullName.data &&
    userFullName.data.length > 0
  ) {
    const listAppointments: UserAppointmentType[] = [];

    for (let i = 0; i < appointments.data.length; i++) {
      const barberInfo = await supabase
        .from("barber_shop")
        .select("barber_id")
        .eq("barber_shop_id", appointments.data[i].barber_shop_id);

      console.log(appointments.data[i].scheduled_time);

      if (barberInfo.data && barberInfo.data.length > 0) {
        const date = new Date(appointments.data[i].scheduled_time);

        const dateFormatted = date.toLocaleDateString();
        const timeFormatted = date.toLocaleTimeString("pt-BR").slice(0, 5);

        listAppointments.push({
          schedulingdId: appointments.data[i].scheduling_id,
          barberId: barberInfo.data[0].barber_id,
          barberShopId: appointments.data[i].barber_shop_id,
          customerName: userFullName.data[0].full_name,
          dateFormated: dateFormatted,
          timeFormated: timeFormatted,
        });
      }
    }

    return listAppointments ?? null;
  }
}

export async function deleteUserAppointment(
  schedulingdId: string,
  barberShopId: string,
  barberId: string,
  customerName: string,
  dateFormated: string,
  timeFormated: string,
) {
  const supabase = await createClient();

  if (!schedulingdId || !barberShopId) {
    return;
  }

  const { error } = await supabase
    .from("scheduling")
    .delete()
    .eq("barber_shop_id", barberShopId)
    .eq("scheduling_id", schedulingdId);

  if (error) {
    return error;
  }

  await supabase.from("notifications").insert({
    barber_shop_id: barberShopId,
    user_id: barberId,
    message: `${customerName} desmarcou o corte agendado para o dia ${dateFormated} às ${timeFormated}`,
    is_read: false,
  });
}
