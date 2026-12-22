"use server";

import { createClient } from "./server";
import type { cadasterBarberShopType } from "@/app/cadastro-barbearia/_hooks/useCadasterBarberShop";
import { AddressType } from "@/app/catalogo/[barber_shop_id]/_type/barberShopType";
import { BarberAppointmentsType } from "@/app/catalogo/[barber_shop_id]/_components/type/BarberAppointmentsType";
import { SocioType } from "@/app/cadastro-barbearia/_type/type";
import CepType from "@/app/cadastro-barbearia/_type/type";

export async function verifyIsValidCnpj(
  cnpj: string,
  userName: string,
  cpf: string,
): Promise<{ isError: boolean; messageError: string }> {
  try {
    const cnpjFormated = cnpj
      .replaceAll(".", "")
      .replaceAll("/", "")
      .replaceAll("-", "");

    const response = await fetch(
      `https://publica.cnpj.ws/cnpj/${cnpjFormated}`,
    );

    const data = await response.json();

    if (data.titulo === "Muitas requisições") {
      return {
        isError: true,
        messageError:
          "Muitas tentativas. Aguarde 1 minuto para tentar novamente.",
      };
    }

    if (data.titulo === "Não encontrado") {
      return {
        isError: true,
        messageError: "CNPJ não encontrado. Confira se o número está correto.",
      };
    }

    if (data.titulo === "Requisição inválida") {
      return {
        isError: true,
        messageError: "CNPJ inválido. Verifique os números e tente novamente.",
      };
    }

    if (!response.ok) {
      throw new Error();
    }

    let isPartner: boolean = false;

    data.socios.forEach((currentPartner: SocioType) => {
      if (
        currentPartner.nome === userName &&
        currentPartner.cpf_cnpj_socio === `***${cpf.slice(3, 9)}**`
      ) {
        isPartner = true;
      }
    });

    if (data.razao_social === userName) {
      isPartner = true;
    }

    if (!isPartner) {
      return {
        isError: true,
        messageError:
          "Seu nome ou CPF não consta como sócio ou titular deste CNPJ.",
      };
    }

    return {
      isError: false,
      messageError: "",
    };
  } catch {
    return {
      isError: true,
      messageError: "Erro ao consultar o CNPJ. Tente novamente em instantes.",
    };
  }
}

export async function cadasterBarberShop(
  dataBarberShop: cadasterBarberShopType,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const userInfo = await supabase
    .from("users")
    .select("full_name, cpf")
    .eq("user_id", data?.user?.id);

  if (userInfo.data && userInfo.data.length > 0) {
    const isValidCnpj = await verifyIsValidCnpj(
      dataBarberShop.cnpj,
      userInfo.data[0].full_name,
      userInfo.data[0].cpf,
    );

    if (isValidCnpj.isError) {
      return;
    }

    const barberShopCadasterInfo = await supabase.from("barber_shop").insert({
      barber_id: data.user?.id,
      barber_shop_name: dataBarberShop.barberShopName,
      cnpj: dataBarberShop.cnpj,
      cep: dataBarberShop.cep,
      state: dataBarberShop.state.toLowerCase(),
      city: dataBarberShop.city,
      street_number: dataBarberShop.numberAddress,
      street_address: dataBarberShop.address,
    });

    return { barberId: data.user?.id, error: barberShopCadasterInfo.error };
  }
}

export async function canUserReview(barberShopId: string) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const ratingUser = await supabase
    .from("rating_barber_shop")
    .select("*")
    .eq("barber_shop_id", barberShopId)
    .eq("user_id", data.user?.id);

  if (ratingUser.data?.length !== 0) {
    return true;
  } else {
    return false;
  }
}

export async function RatingBarberShop(
  barberShopId: string | undefined,

  rating: number | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const userInfo = await supabase
    .from("users")
    .select("role")
    .eq("user_id", data.user?.id);

  if (!userInfo.data || userInfo.data[0].role === "barber") {
    return;
  }

  await supabase.from("rating_barber_shop").insert({
    user_id: data.user?.id,
    barber_shop_id: barberShopId,
    rating: rating,
  });
}

export async function UpdateRatingBarberShop(
  barberShopId: string | undefined,
  rating: number | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const userInfo = await supabase
    .from("users")
    .select("role")
    .eq("user_id", data.user?.id);

  if (!userInfo.data || userInfo.data[0].role === "barber") {
    return;
  }

  await supabase
    .from("rating_barber_shop")
    .update({
      rating: rating,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("user_id", data.user?.id);
}

async function verifyIsBarber(barberShopId: string | undefined) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  if (!barberShopId || !data.user?.id) {
    return;
  }

  const barberShopInfo = await supabase
    .from("barber_shop")
    .select("barber_shop_id, barber_id")
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  const userInfo = await supabase
    .from("users")
    .select("role")
    .eq("user_id", data.user?.id);

  if (
    !barberShopInfo.data ||
    barberShopInfo.data.length <= 0 ||
    !barberShopInfo.data[0].barber_id ||
    !barberShopInfo.data[0].barber_shop_id ||
    !userInfo.data ||
    userInfo.data.length <= 0 ||
    userInfo.data[0].role !== "barber"
  ) {
    return false;
  }

  return true;
}

export async function UpdateBarberShopName(
  barberShopId: string | undefined,
  newName: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !newName) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({ barber_shop_name: newName })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function UpdateBarberShopDescription(
  barberShopId: string | undefined,
  newDescription: string,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({ description: newDescription })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function UpdateBarberShopCnpj(
  barberShopId: string | undefined,
  newCnpj: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const barberInfo = await supabase
    .from("users")
    .select("full_name, cpf")
    .eq("user_id", data.user?.id);

  if (barberInfo.data && barberInfo.data.length > 0) {
    const isBarber = await verifyIsBarber(barberShopId);

    if (!isBarber || !newCnpj) {
      return;
    }

    const isValidCnpj = await verifyIsValidCnpj(
      newCnpj,
      barberInfo.data[0].full_name,
      barberInfo.data[0].cpf,
    );

    if (isValidCnpj.isError) {
      return isValidCnpj;
    }

    const { error } = await supabase
      .from("barber_shop")
      .update({ cnpj: newCnpj })
      .eq("barber_shop_id", barberShopId)
      .eq("barber_id", data.user?.id);

    if (error) {
      return {
        isError: true,
        messageError: "Não foi possível atualizar o CNPJ, tente novamente",
      };
    }
  }
}

export async function getNewAddress(newCep: string, barberShopId: string) {
  if (!newCep) {
    return;
  }

  const supabase = await createClient();

  const response = await fetch(
    `https://viacep.com.br/ws/${newCep.replace("-", "")}/json/`,
  );
  const dataCep: CepType = await response.json();

  if (dataCep.erro) {
    return;
  }

  const { data } = await supabase
    .from("barber_shop")
    .select("state, city, street_address")
    .eq("barber_shop_id", barberShopId);

  if (data && data.length > 0) {
    const InfoAddress: AddressType = {
      cep: newCep,
      oldState: data[0].state.toUpperCase(),
      oldCity: data[0].city,
      oldStreet_address: data[0].street_address,
      newState: dataCep.uf.toUpperCase(),
      newCity: dataCep.localidade,
      newStreet_address: dataCep.logradouro,
    };

    return InfoAddress;
  }
}

export async function UpdateBarberShopAddress(
  barberShopId: string | undefined,
  Address: AddressType | null | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !Address) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({
      cep: Address.cep,
      state: Address.newState.toLowerCase(),
      city: Address.newCity,
      street_address: Address.newStreet_address,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function updateCity(
  barberShopId: string | undefined,
  newCity: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !newCity) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({
      city: newCity,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function updateStreetAddress(
  barberShopId: string | undefined,
  newStreetAddress: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !newStreetAddress) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({
      street_address: newStreetAddress,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function updateState(
  barberShopId: string | undefined,
  state: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !state) {
    return;
  }

  const { error } = await supabase
    .from("barber_shop")
    .update({
      state: state,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  console.log(error);

  return error;
}

export async function UpdateBarberShopStreetNumber(
  barberShopId: string | undefined,
  newStreetNumber: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber) {
    return;
  }

  console.log(newStreetNumber);

  const { error } = await supabase
    .from("barber_shop")
    .update({ street_number: newStreetNumber ?? null })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id);

  return error;
}

export async function AddNewTime(
  barberShopId: string,
  newTime: string | undefined,
  monday: boolean,
  tuesday: boolean,
  wednesday: boolean,
  thursday: boolean,
  friday: boolean,
  saturday: boolean,
  sunday: boolean,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !data.user?.id) {
    return;
  }

  const weekDays = {
    monday: monday,
    tuesday: tuesday,
    wednesday: wednesday,
    thursday: thursday,
    friday: friday,
    saturday: saturday,
    sunday: sunday,
  };

  const listErrors: object[] = [];

  for (const [weekDay, isTrue] of Object.entries(weekDays)) {
    if (isTrue) {
      const { error } = await supabase.from("times").insert({
        barber_shop_id: barberShopId,
        barber_id: data.user?.id,
        time: newTime,
        availability_day: weekDay,
      });

      if (error) {
        listErrors.push({ availability_day: weekDay });
      }
    }
  }

  return listErrors;
}

export async function DeleteTime(
  barberShopId: string | undefined,
  timeId: string | undefined,
) {
  const supabase = await createClient();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !barberShopId || !timeId) {
    return;
  }

  const schedules = await supabase
    .from("scheduling")
    .select("user_id, scheduled_time")
    .eq("time_id", timeId);

  if (schedules.data && schedules.data.length > 0) {
    for (let i = 0; i < schedules.data.length; i++) {
      const { error } = await supabase
        .from("times")
        .delete()
        .eq("time_id", timeId)
        .eq("barber_shop_id", barberShopId);

      if (error) {
        return;
      }

      const date = new Date(schedules.data[i].scheduled_time);

      const dateFormated = date.toLocaleDateString("pt-BR");
      const timeFormated = date.toLocaleTimeString("pt-BR").slice(0, 5);

      await supabase.from("notifications").insert({
        barber_shop_id: barberShopId,
        user_id: schedules.data[i].user_id,
        message: `Seu corte agendado para o dia ${dateFormated} às ${timeFormated} foi desmarcado`,
        is_read: false,
      });
    }
  }
}

export async function EditTime(
  barberShopId: string | undefined,
  timeId: string | undefined,
  newTime: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber || !timeId) {
    return;
  }
  await supabase
    .from("times")
    .update({
      time: newTime,
    })
    .eq("barber_shop_id", barberShopId)
    .eq("barber_id", data.user?.id)
    .eq("time_id", timeId);
}

export async function ScheduleAppointment(
  barberShopId: string,
  day: number | undefined,
  month: number | undefined,
  year: number | undefined,
  time: string | undefined,
  timeId: string | undefined,
) {
  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  if (
    !barberShopId ||
    !day ||
    !month ||
    !year ||
    !time ||
    (!data.user?.id && !timeId)
  ) {
    return;
  }

  const appointment: string = `${year}-${month}-${day} ${time}`;

  const appointmentInBd = await supabase
    .from("scheduling")
    .select("*")
    .eq("scheduled_time", appointment);

  if (appointmentInBd.data && appointmentInBd.data.length > 0) {
    return;
  }

  const { error } = await supabase.from("scheduling").insert({
    user_id: data.user?.id,
    barber_shop_id: barberShopId,
    time_id: timeId,
    scheduled_time: appointment,
  });

  return error;
}

export async function getBarberAppointments(barberShopId: string) {
  const supabase = await createClient();

  const barberSchedules = await supabase
    .from("scheduling")
    .select("scheduling_id, user_id, scheduled_time")
    .eq("barber_shop_id", barberShopId);

  if (barberSchedules.data && barberSchedules.data.length > 0) {
    const listBarberAppointments: BarberAppointmentsType[] = [];

    for (let i = 0; i < barberSchedules.data.length; i++) {
      const customerInfo = await supabase
        .from("users")
        .select("full_name")
        .eq("user_id", barberSchedules.data[i].user_id);

      if (customerInfo.data && customerInfo.data.length > 0) {
        const date = new Date(barberSchedules.data[i].scheduled_time);

        const dateFormated = date.toLocaleDateString("pt-BR");
        const timeFormated = date.toLocaleTimeString("pt-BR").slice(0, 5);

        listBarberAppointments.push({
          schedulingdId: barberSchedules.data[i].scheduling_id,
          customerName: customerInfo.data[0].full_name,
          customerId: barberSchedules.data[i].user_id,
          dateFormated: dateFormated,
          timeFormated: timeFormated,
        });
      } else {
        break;
      }
    }

    return listBarberAppointments ?? null;
  }
}

export async function deleteAppointment(
  schedulingdId: string,
  barberShopId: string,
  userId: string,
  dateFormated: string,
  timeFormated: string,
) {
  if (!schedulingdId || !barberShopId) {
    return;
  }

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber) {
    return;
  }

  const supabase = await createClient();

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
    user_id: userId,
    message: `Seu corte agendado para o dia ${dateFormated} às ${timeFormated} foi desmarcado`,
    is_read: false,
  });
}

export async function AddBannerBarberShop(
  bannerImage: File,
  barberShopId: string,
) {
  const supabase = await createClient();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber) {
    return;
  }

  const { error } = await supabase.storage
    .from("banners-barbershop")
    .upload(`${barberShopId}/banner-barbershop.png`, bannerImage);

  return error;
}

export async function UpdateBannerBarberShop(
  bannerImage: File,
  barberShopId: string,
) {
  const supabase = await createClient();

  const isBarber = await verifyIsBarber(barberShopId);

  if (!isBarber) {
    return;
  }

  const { error } = await supabase.storage
    .from("banners-barbershop")
    .update(`${barberShopId}/banner-barbershop.png`, bannerImage);

  return error;
}
