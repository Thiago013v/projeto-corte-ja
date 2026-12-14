import { createClient } from "@/lib/supabase/server";
import BarberShopContent from "./BarberShopContent";
import { connection } from "next/server";

export default async function VerifyIsBarber({
  params,
}: {
  params: Promise<{ barber_shop_id: string }>;
}) {
  await connection();

  const supabase = await createClient();

  const { data } = await supabase.auth.getUser();

  const barber = await supabase
    .from("users")
    .select("role")
    .eq("user_id", data.user?.id);

  const isBarber =
    barber.data && barber.data.length > 0 && barber.data[0].role === "barber"
      ? true
      : false;

  return <BarberShopContent params={params} isBarber={isBarber} />;
}
