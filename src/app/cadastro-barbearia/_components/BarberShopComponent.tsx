import CardsCadasterBarberShop from "../_components/CardsCadasterBarberShop";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function BarberShopComponent() {
  await connection();

  const supabase = await createClient();

  const { data } = await supabase.auth.getClaims();
  const user = await supabase.auth.getUser();

  const userId = await supabase
    .from("users")
    .select("role")
    .eq("user_id", user.data.user?.id);

  const barberShopInfo = await supabase
    .from("barber_shop")
    .select("*")
    .eq("barber_id", user.data.user?.id);

  if (!data?.claims || !userId.data) {
    redirect("/cadastro-usuario");
  }

  return (
    <main className="flex flex-col justify-center items-center w-full h-full">
      <h1 className="max-sm:text-[0.9rem] max-lg:mt-4 text text-center text-red-500 font-bold mb-10">
        *É necessário ter uma conta de barbeiro criada e estar logada nela
      </h1>

      <div className="flex flex-row justify-center items-center gap-4 w-full">
        <CardsCadasterBarberShop
          isBarber={
            userId.data && userId.data[0].role === "barber" ? true : false
          }
          hasBarbershop={
            barberShopInfo.data && barberShopInfo.data.length > 0 ? true : false
          }
          userId={user.data.user?.id}
        ></CardsCadasterBarberShop>
      </div>
    </main>
  );
}
