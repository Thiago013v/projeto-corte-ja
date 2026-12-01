"use client";

import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import ScheduleCard from "../_components/ScheduleCard";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { use } from "react";

export default function BarberShopContent({
  params,
}: {
  params: Promise<{ barber_shop_id: string }>;
}) {
  const { barber_shop_id } = use(params);
  const { setShowScheduleCard, showScheduleCard } = useBarberShopContext();

  console.log(barber_shop_id);

  return (
    <>
      <ScheduleCard></ScheduleCard>

      <main
        className={`flex flex-col w-full h-full ${showScheduleCard && "blur-md brightness-50 pointer-events-none select-none"}`}
      >
        <section className="bg-red-500 w-full h-[40%]"></section>

        <section className="flex flex-row pl-4 pr-4 mt-4">
          <div className="flex flex-col">
            <h1 className="text-3xl">Nome da Barbearia</h1>
            <div className="flex flex-row items-center mt-4 gap-2">
              <h2 className="flex flex-row text-2xl">Avalie essa barbearia:</h2>
              <Rating
                readOnly={true}
                value={0}
                icon={<LiaStarSolid />}
                emptyIcon={<LiaStarSolid className="text-zinc-300" />}
              ></Rating>
            </div>
            <article className="flex flex-col gap-2 w-[80%] mt-4">
              <h2 className="text-2xl">Descrição:</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam
                augue ipsum, commodo quis mattis sit amet, interdum non sapien.
                Pellentesque eu neque vitae arcu facilisis accumsan. Vestibulum
                porta eros at augue tincidunt pulvinar. Nullam euismod at sapien
                aliquet mollis. Pellentesque habitant morbi tristique senectus
                et netus et malesuada fames ac turpis egestas. Morbi id nulla id
                augue pretium ultricies mattis sed nisl. Fusce enim quam,
                tristique nec posuere in, egestas id augue.
              </p>
            </article>
            <div className="flex flex-row gap-2 mt-4">
              <h2>CNPJ: 1234.5678.9012-AB</h2>
            </div>
          </div>

          <aside className="flex flex-col w-[60%] h-full">
            <button
              className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-[50%]"
              onClick={() => setShowScheduleCard(true)}
            >
              Horários
            </button>

            <div className="flex flex-col gap-4 mt-4">
              <h2 className="text-2xl">Endereço:</h2>
              <h3>CEP: 11725060</h3>
              <h3>Estado: SP</h3>
              <h3>Cidade: Praia Grande</h3>
              <h3>Número de Endereço: 33</h3>
              <h3>Rua: João Mendes Júnior</h3>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
