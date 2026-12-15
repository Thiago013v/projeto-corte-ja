"use server";

import { createClient } from "./server";

export default async function GetBarbersShop(
  from: number,
  to: number,
  filterNameBarberShop?: string | undefined | null,
  filterStateBarberShop?: string | undefined | null,
) {
  if (!filterStateBarberShop) {
    const supabase = await createClient();

    const { data } = await supabase
      .from("barber_shop")
      .select(
        "barber_shop_id, barber_shop_name, state, city, rating, banner_url",
      )
      .ilike(
        "barber_shop_name",
        `${filterNameBarberShop ? `%${filterNameBarberShop}%` : "*"}`,
      )
      .range(from, to);

    return data;
  } else {
    const supabase = await createClient();

    const { data } = await supabase
      .from("barber_shop")
      .select(
        "barber_shop_id, barber_shop_name, state, city, rating, banner_url",
      )
      .ilike(
        "barber_shop_name",
        `${filterNameBarberShop ? `%${filterNameBarberShop}%` : "*"}`,
      )
      .eq("state", filterStateBarberShop)
      .range(from, to);

    return data;
  }
}
