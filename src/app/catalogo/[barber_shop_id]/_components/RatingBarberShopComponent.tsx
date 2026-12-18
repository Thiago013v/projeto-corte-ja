"use client";

import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import { RatingBarberShop } from "@/lib/supabase/barberShop";
import { UpdateRatingBarberShop } from "@/lib/supabase/barberShop";
import { canUserReview } from "@/lib/supabase/barberShop";
import { verifyIsUserAuthenticated } from "@/lib/supabase/user";
import { redirect } from "next/navigation";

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
        const isUserAuthenticated = await verifyIsUserAuthenticated();

        if (!isUserAuthenticated) {
          redirect("/login");
        }

        setNewRating(newValue ?? 0);

        const isReviewAllowed = await canUserReview(barberShopId);

        if (isReviewAllowed) {
          await UpdateRatingBarberShop(barberShopId, newValue ?? 0);

          return;
        }

        await RatingBarberShop(barberShopId, newValue ?? 0);

        return;
      }}
      value={newRating}
      icon={<LiaStarSolid />}
      emptyIcon={<LiaStarSolid className="text-zinc-300" />}
    ></Rating>
  );
}
