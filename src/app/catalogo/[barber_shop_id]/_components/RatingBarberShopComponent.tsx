"use client";

import { createClient } from "@/lib/supabase/client";
import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import { RatingBarberShop } from "@/lib/supabase/barberShop";
import { UpdateRatingBarberShop } from "@/lib/supabase/barberShop";

export default function RatingBarberShopComponent({
  barberShopId,
  newRating,
  setNewRating,
  isBarber,
}: {
  barberShopId: string;
  newRating: number;
  setNewRating: (newRating: number) => void;
  isBarber: boolean;
}) {
  return (
    <Rating
      name="simple-controlled"
      readOnly={isBarber && true}
      onChange={async (event, newValue) => {
        setNewRating(newValue ?? 0);

        const supabase = createClient();

        const { data } = await supabase.auth.getUser();

        const ratingUser = await supabase
          .from("rating_barber_shop")
          .select("*")
          .eq("barber_shop_id", barberShopId)
          .eq("user_id", data.user?.id);

        if (ratingUser.data?.length !== 0) {
          await UpdateRatingBarberShop(
            barberShopId,
            data.user?.id,
            newValue ?? 0,
          );

          return;
        }

        await RatingBarberShop(barberShopId, data.user?.id, newValue ?? 0);

        return;
      }}
      value={newRating}
      icon={<LiaStarSolid />}
      emptyIcon={<LiaStarSolid className="text-zinc-300" />}
    ></Rating>
  );
}
