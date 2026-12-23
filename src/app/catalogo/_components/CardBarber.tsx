import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import Image from "next/image";

export default function CardBarber({
  barberShopName,
  state,
  city,
  rating,
  bannerUrl,
}: {
  barberShopName: string;
  state: string;
  city: string;
  rating: number;
  bannerUrl: string | undefined;
}) {
  return (
    <div className="flex flex-col w-[300.067px] bg-primary p-4 rounded-md shadow-md cursor-pointer">
      {bannerUrl ? (
        <Image
          src={bannerUrl}
          alt="teste"
          width={1000}
          height={100}
          className="w-full aspect-[2.2/1] object-cover"
        ></Image>
      ) : (
        <div className="w-full h-30 bg-zinc-400 mb-4"></div>
      )}

      <div>
        <h3 className="text-surface font-bold text-2xl">{barberShopName}</h3>
        <p className="text-zinc-400 font-bold">
          {city}, {state.toUpperCase()}
        </p>
      </div>

      <Rating
        readOnly={true}
        value={rating}
        icon={<LiaStarSolid />}
        emptyIcon={<LiaStarSolid className="text-zinc-300" />}
        className="self-end"
      ></Rating>
    </div>
  );
}
