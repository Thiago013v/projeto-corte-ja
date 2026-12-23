"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import { ChangeEvent, useEffect, useState } from "react";
import { UpdateBarberShopDescription } from "@/lib/supabase/barberShop";
import { createClient } from "@/lib/supabase/client";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";

export default function EditDescription({
  barberShopId,
  originalDescription,
  setDescription,
}: {
  barberShopId: string;
  originalDescription: string;
  setDescription: (newDescription: string) => void;
}) {
  const { showEditDescriptionCard, setShowEditDescriptionCard } =
    useBarberShopContext();
  const [newDescription, setNewDescription] = useState<string>("");
  const { setIsSucess, setMessage, setShowToastCorteJa } =
    useToastCorteJaContext();

  useEffect(() => {
    async function updateDescriptionState() {
      const supabase = createClient();

      const { data } = await supabase
        .from("barber_shop")
        .select("description")
        .eq("barber_shop_id", barberShopId);

      if (data && data.length > 0 && data[0].description) {
        setNewDescription(data[0].description);
      }
      return;
    }

    updateDescriptionState();
  }, [barberShopId, setDescription]);

  return (
    <AnimatePresence initial={false}>
      {showEditDescriptionCard ? (
        <motion.div
          className="flex flex-col items-center  bg-surface rounded-lg max-sm:w-full max-md:w-[60%] w-[40%] shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 max-sm:h-[60%] h-[40%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-2xl font-bold mb-6">
            Edite a descrição da sua barbearia
          </h2>

          <div className="flex flex-row justify-center items-center gap-4 mb-2">
            <p className="text-center text-zinc-400 font-bold">
              A Descrição deve conter, no máximo, 500 caracteres
            </p>

            <p
              className={`${newDescription && newDescription.length === 500 && "text-red-500"}`}
            >
              {newDescription.length} / 500
            </p>
          </div>

          <button
            onClick={() => {
              setNewDescription(originalDescription);

              setShowEditDescriptionCard(false);
            }}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
          </button>

          <textarea
            className="w-full h-full border rounded-md resize-none p-2"
            value={newDescription}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
              if (e.target.value.length >= 501) {
                return;
              }

              setNewDescription(e.target.value);
            }}
          ></textarea>

          <button
            className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full mt-2"
            onClick={async () => {
              const error = await UpdateBarberShopDescription(
                barberShopId,
                newDescription,
              );

              if (error) {
                return;
              }

              setIsSucess(true);
              setMessage("Descrição atualizada");
              setShowToastCorteJa(true);
              setDescription(newDescription);
              setShowEditDescriptionCard(false);
            }}
          >
            Confirmar Edição
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
