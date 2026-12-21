import { createClient } from "@/lib/supabase/server";
import BarberShopContent from "./BarberShopContent";
import { connection } from "next/server";
import barberShopType from "../_type/barberShopType";
import { notFound } from "next/navigation";

export default async function BarberShopResolver({
  params,
}: {
  params: Promise<{ barber_shop_id: string }>;
}) {
  await connection();

  const { barber_shop_id } = await params;

  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const barberShopInfo = await supabase
    .from("barber_shop")
    .select("*")
    .eq("barber_shop_id", barber_shop_id);

  const barberShopObject: barberShopType =
    barberShopInfo && barberShopInfo.data ? barberShopInfo.data[0] : null;

  if (barberShopInfo.data && !barberShopInfo.data[0]) {
    notFound();
  }

  const barber = await supabase
    .from("users")
    .select("role")
    .eq("user_id", data.user?.id);

  const ratingUserInfo = await supabase
    .from("rating_barber_shop")
    .select("*")
    .eq("barber_shop_id", barber_shop_id)
    .eq("user_id", data.user?.id);

  const ratingUser: number = ratingUserInfo.data
    ? ratingUserInfo?.data[0]?.rating
    : 0;

  const isBarber =
    barber.data && barber.data.length > 0 && barber.data[0].role === "barber"
      ? true
      : false;

  const barberShopOwnerInfo = await supabase
    .from("barber_shop")
    .select("*")
    .eq("barber_id", data.user?.id)
    .eq("barber_shop_id", barber_shop_id);

  const isBarberShopOwnerInfo =
    barberShopOwnerInfo.data && barberShopOwnerInfo.data.length > 0
      ? true
      : false;

  if (!barberShopInfo) {
    return <div></div>;
  }

  return (
    <BarberShopContent
      isBarber={isBarber}
      barberShop={barberShopObject}
      userRating={ratingUser}
      barberShopId={barber_shop_id}
      isBarberShopOwner={isBarberShopOwnerInfo}
    />
  );
}
