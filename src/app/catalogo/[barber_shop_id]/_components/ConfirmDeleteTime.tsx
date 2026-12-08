"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { DeleteTime } from "@/lib/supabase/barberShop";

export default function ConfirmDeleteTime() {
  const { showConfirmDeleteTime, setShowConfirmDeleteTime } =
    useBarberShopContext();

  return (
    <AnimatePresence initial={false}>
      {showConfirmDeleteTime?.showConfirmDeleteTime &&
      showConfirmDeleteTime.editOrDelete === "delete" ? (
        <motion.div
          className="flex flex-col justify-between items-center  bg-surface rounded-lg shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 gap-4 w-[70%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="font-bold">
            Atenção: excluir este horário afetará{" "}
            <span className="font-extrabold">TODOS</span> os dias da semana.
          </h2>

          <div className="flex flex-row justify-center items-center gap-2">
            <button
              className="bg-cards p-2 pl-4 pr-4 rounded-md text-primary hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={() =>
                setShowConfirmDeleteTime({ showConfirmDeleteTime: false })
              }
            >
              Cancelar
            </button>
            <button
              className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full font-bold"
              onClick={async () => {
                await DeleteTime(
                  showConfirmDeleteTime.barberShopId,
                  showConfirmDeleteTime.timeId,
                  showConfirmDeleteTime.userId,
                );

                setShowConfirmDeleteTime({ showConfirmDeleteTime: false });
                return;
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
