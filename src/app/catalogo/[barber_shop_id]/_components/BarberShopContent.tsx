"use client";

import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import ScheduleCard from "../_components/ScheduleCard";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { use, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import barberShopType from "../_type/barberShopType";

export default function BarberShopContent({
  params,
}: {
  params: Promise<{ barber_shop_id: string }>;
}) {
  const { barber_shop_id } = use(params);
  const { setShowScheduleCard, showScheduleCard } = useBarberShopContext();
  const [barberShop, setBarberShop] = useState<barberShopType | null>(null);

  useEffect(() => {
    async function getBarberShop() {
      const supabase = createClient();

      const { data } = await supabase
        .from("barber_shop")
        .select("*")
        .eq("barber_shop_id", barber_shop_id);

      if (data) {
        const BarberShopObject: barberShopType = data[0];

        setBarberShop(BarberShopObject);
      }

      return;
    }

    getBarberShop();
  }, [barber_shop_id]);

  return (
    <>
      <ScheduleCard></ScheduleCard>

      <main
        className={`flex flex-col w-full h-full ${showScheduleCard && "blur-md brightness-50 pointer-events-none select-none"}`}
      >
        <section className="bg-red-500 w-full h-[40%]"></section>

        <section className="flex flex-row justify-between w-full pl-4 pr-4 mt-4">
          <div className="flex flex-col">
            <h1 className="text-3xl">{barberShop?.barber_shop_name}</h1>
            <div className="flex flex-row items-center mt-4 gap-2">
              <h2 className="flex flex-row text-2xl">Avalie essa barbearia:</h2>
              <Rating
                readOnly={true}
                defaultValue={barberShop?.rating}
                icon={<LiaStarSolid />}
                emptyIcon={<LiaStarSolid className="text-zinc-300" />}
              ></Rating>
            </div>
            <article className="flex flex-col gap-2 w-[80%] mt-4">
              <h2 className="text-2xl">Descrição:</h2>
              <p>{barberShop?.description}</p>
            </article>
            <div className="flex flex-row gap-2 mt-4">
              <h2>CNPJ: {barberShop?.cnpj}</h2>
            </div>
          </div>

          <aside className="flex flex-col items-end w-[60%] h-full">
            <div>
              <button
                className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-[137.633px]"
                onClick={() => setShowScheduleCard(true)}
              >
                Horários
              </button>
              <div className="flex flex-col gap-4 mt-4">
                <h2 className="text-2xl">Endereço:</h2>
                <h3>CEP: {barberShop?.cep}</h3>
                <h3>Estado: {barberShop?.state.toUpperCase()}</h3>
                <h3>Cidade: {barberShop?.city}</h3>
                <h3>Rua: {barberShop?.street_address}</h3>
                <h3>Número de Endereço: {barberShop?.street_number}</h3>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
