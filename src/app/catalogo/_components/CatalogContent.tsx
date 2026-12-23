"use client";

import Aside from "../_components/Aside";
import CardBarber from "../_components/CardBarber";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";
import { useState, useEffect } from "react";
import GetBarbersShop from "@/lib/supabase/catalog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { useSearchParams } from "next/navigation";
import useUserAppointmentContext from "@/app/_hooks/useUserAppointmentContext";

export interface ListBarbersShopType {
  barber_shop_id: string;
  barber_shop_name: string;
  state: string;
  city: string;
  rating: number;
  banner_url: string;
}

export default function CatalogContent() {
  const [listBarbersShop, setListBarbersShop] = useState<
    ListBarbersShopType[] | null
  >(null);
  const [filterNameBarberShop, setFilterNameBarberShop] = useState<string>("");
  const [filterCityBarberShop, setFilterCityBarberShop] = useState<string>("");
  const { showUserAppointmentCard } = useUserAppointmentContext();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());

  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");
  const nameBarberShop = searchParams.get("filterNameBarberShop");
  const stateBarberShop = searchParams.get("filterStateBarberShop");
  const cityBarberShop = searchParams.get("filterCityBarberShop");
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    async function getBarbersShopList() {
      if (
        (!fromParam || !toParam) &&
        !filterNameBarberShop &&
        !stateBarberShop &&
        !cityBarberShop
      ) {
        const barbersShop = await GetBarbersShop(0, 5);

        if (barbersShop.error) {
          setIsError(true);
          return;
        }

        setListBarbersShop(barbersShop.data);

        return;
      } else {
        const barbersShop = await GetBarbersShop(
          Number(fromParam),
          Number(toParam) === 0 ? 5 : Number(toParam),
          nameBarberShop,
          stateBarberShop,
          cityBarberShop,
        );

        if (barbersShop.error) {
          setIsError(true);
          return;
        }

        setListBarbersShop(barbersShop.data);

        return;
      }
    }

    getBarbersShopList();
  }, [
    searchParams,
    router,
    pathname,
    fromParam,
    toParam,
    filterNameBarberShop,
    nameBarberShop,
    stateBarberShop,
    cityBarberShop,
  ]);

  return (
    <main
      className={`${showUserAppointmentCard && "blur-md brightness-50 pointer-events-none select-none"} flex flex-col lg:grid lg:grid-cols-[0.5fr_1fr] 2xl:grid-cols-[384px_960px] lg:grid-rows-[1fr] gap-4 justify-center items-center`}
    >
      <Aside
        filterNameBarberShop={filterNameBarberShop}
        setFilterNameBarberShop={setFilterNameBarberShop}
        pathname={pathname}
        router={router}
        params={params}
        filterCityBarberShop={filterCityBarberShop}
        setFilterCityBarberShop={setFilterCityBarberShop}
      ></Aside>
      <section className="flex flex-col gap-4 justify-center items-center col-start-2 col-end-3 row-start-1 row-end-2">
        <ul className="flex flex-row justify-center items-center flex-wrap gap-4">
          {listBarbersShop?.map((currentBarberShop: ListBarbersShopType) => (
            <Link
              key={currentBarberShop.barber_shop_id}
              href={`catalogo/${currentBarberShop.barber_shop_id}`}
            >
              <CardBarber
                barberShopName={currentBarberShop.barber_shop_name}
                state={currentBarberShop.state}
                city={currentBarberShop.city}
                rating={currentBarberShop.rating}
                bannerUrl={currentBarberShop?.banner_url}
              ></CardBarber>
            </Link>
          ))}
          {listBarbersShop?.length === 0 && !isError ? (
            <li className="text-2xl text-zinc-500 font-bold">
              Nenhuma barbearia encontrada
            </li>
          ) : (
            listBarbersShop?.length === 0 &&
            isError && (
              <li className="text-2xl text-red-500 font-bold">
                Ocorreu um erro durante a busca por barbearias
              </li>
            )
          )}
        </ul>

        <ButtonGroup className="max-md:mb-6">
          <Button
            className="bg-surface cursor-pointer shadow-md p-5 hover:text-surface hover:bg-hover-secondary"
            onClick={() => {
              if (
                !fromParam ||
                !toParam ||
                Number(fromParam) === 6 ||
                Number(toParam) === 11
              ) {
                params.delete("from");
                params.delete("to");
                router.push(pathname + "?" + params.toString());

                return;
              }

              params.set("from", String(Number(fromParam) - 6));
              params.set("to", String(Number(toParam) - 6));

              router.push(pathname + "?" + params.toString());
            }}
          >
            <FaArrowLeft />
          </Button>
          <Button
            className="bg-surface cursor-pointer shadow-md p-5 hover:text-surface hover:bg-hover-secondary"
            onClick={() => {
              if (listBarbersShop?.length === 0) {
                return;
              }

              if (!fromParam || !toParam) {
                params.set("from", "6");
                params.set("to", "11");
              } else {
                params.set("from", String(Number(fromParam) + 6));
                params.set("to", String(Number(toParam) + 6));
              }

              router.push(pathname + "?" + params.toString());
            }}
          >
            <FaArrowRight />
          </Button>
        </ButtonGroup>
      </section>
    </main>
  );
}
