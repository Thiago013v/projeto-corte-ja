"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";

export default function EditDescription() {
  const { showEditDescriptionCard, setShowEditDescriptionCard } =
    useBarberShopContext();

  return (
    <AnimatePresence initial={false}>
      {showEditDescriptionCard ? (
        <motion.div
          className="flex flex-col items-center  bg-surface rounded-lg w-[40%] shadow-lg p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 h-[40%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="text-2xl font-bold mb-6">
            Edite a descrição da sua barbearia
          </h2>

          <button
            onClick={() => setShowEditDescriptionCard(false)}
            className="cursor-pointer"
          >
            <IoIosClose className="text-4xl top-1 absolute right-1"></IoIosClose>
          </button>

          <textarea className="w-full h-full border rounded-md resize-none p-2"></textarea>

          <button className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-full mt-2">
            Confirmar Edição
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
