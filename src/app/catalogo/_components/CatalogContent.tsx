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

interface ListBarbersShopType {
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

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const fromParam = searchParams.get("from");
  const toParam = searchParams.get("to");

  useEffect(() => {
    async function getBarbersShopList() {
      if (!fromParam || !toParam) {
        const barbersShop = await GetBarbersShop(0, 5);

        setListBarbersShop(barbersShop);
        return;
      } else {
        const barbersShop = await GetBarbersShop(
          Number(fromParam),
          Number(toParam),
        );

        setListBarbersShop(barbersShop);
      }
    }

    getBarbersShopList();
  }, [searchParams, router, pathname, fromParam, toParam]);

  return (
    <main className="flex flex-col lg:grid lg:grid-cols-[0.5fr_1fr] lg:grid-rows-[1fr]">
      <Aside></Aside>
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
                router.push(pathname);
                return;
              }

              const newFromParam = Number(fromParam) - 6;
              const newToParam = Number(toParam) - 6;

              router.push(pathname + `?from=${newFromParam}&to=${newToParam}`);
            }}
          >
            <FaArrowLeft />
          </Button>
          <Button
            className="bg-surface cursor-pointer shadow-md p-5 hover:text-surface hover:bg-hover-secondary"
            onClick={() => {
              const newFromParam = !fromParam ? 6 : Number(fromParam) + 6;
              const newToParam = !toParam ? 11 : Number(toParam) + 6;

              router.push(pathname + `?from=${newFromParam}&to=${newToParam}`);
            }}
          >
            <FaArrowRight />
          </Button>
        </ButtonGroup>
      </section>
    </main>
  );
}
