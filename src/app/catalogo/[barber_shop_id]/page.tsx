import BarberShopContent from "./_components/BarberShopContent";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

export default async function PageBarberShop({
  params,
}: {
  params: Promise<{ barber_shop_id: string }>;
}) {
  return (
    <div className="w-full h-full flex flex-row justify-center items-center">
      <Suspense
        fallback={<Spinner className="w-100 h-25 text-secondary"></Spinner>}
      >
        <BarberShopContent params={params}></BarberShopContent>
      </Suspense>
    </div>
  );
}
