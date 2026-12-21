"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { FaArrowRight } from "react-icons/fa";
import { AddressType } from "../_type/barberShopType";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { UpdateBarberShopAddress } from "@/lib/supabase/barberShop";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";

export default function EditAddressCard({
  barberShopId,
  setCity,
  setStreetAddress,
  setState,
  setBarberShopCep,
  address,
  oldCep,
}: {
  barberShopId: string;
  setCity: (newCity: string | undefined) => void;
  setStreetAddress: (newStreetAddress: string | undefined) => void;
  setState: (newState: string | undefined) => void;
  setBarberShopCep: (oldCep: string | undefined) => void;
  address: AddressType | null | undefined;
  oldCep: string | undefined;
}) {
  const { showEditAddressCard, setShowEditAddressCard } =
    useBarberShopContext();
  const { setIsSucess, setMessage, setShowToastCorteJa } =
    useToastCorteJaContext();

  return (
    <AnimatePresence initial={false}>
      {showEditAddressCard ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 h-[40%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="font-bold">
            Ao editar o CEP, você também estará editando os seguintes campos:
          </h2>
          <div className="flex flex-col gap-4">
            <p className="flex flex-row items-center gap-3">
              Estado: {address?.oldState} <FaArrowRight /> Estado:{" "}
              {address?.newState}
            </p>
            <p className="flex flex-row items-center gap-3">
              Cidade: {address?.oldCity} <FaArrowRight /> Cidade:{" "}
              {address?.newCity}
            </p>
            <p className="flex flex-row items-center gap-3">
              Rua: {address?.oldStreet_address} <FaArrowRight /> Rua:{" "}
              {address?.newStreet_address}
            </p>
          </div>
          <div className="flex flex-row gap-2 justify-center items-center w-full">
            <button
              className="bg-cards p-2 pl-4 pr-4 rounded-md text-primary hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={() => {
                setBarberShopCep(oldCep);
                setShowEditAddressCard(false);
              }}
            >
              Cancelar
            </button>
            <button
              className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={async () => {
                const error = await UpdateBarberShopAddress(
                  barberShopId,
                  address,
                );

                if (error) {
                  return;
                }

                setIsSucess(true);
                setMessage("Endereço atualizado");
                setShowToastCorteJa(true);
                setState(address?.newState);
                setCity(address?.newCity);
                setStreetAddress(address?.newStreet_address);
                setShowEditAddressCard(false);
              }}
            >
              Confirmar
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
