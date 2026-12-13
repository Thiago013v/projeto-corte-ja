import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import { MdOutlineFileUpload } from "react-icons/md";

export default function EditBannerBarberShop() {
  const { setShowEditBannerBarberShop, showEditBannerBarberShop } =
    useBarberShopContext();

  return (
    <AnimatePresence initial={false}>
      {showEditBannerBarberShop ? (
        <motion.div
          className="flex flex-col items-center  bg-surface rounded-lg w-[40%] shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000 h-[40%]"
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <button
            onClick={() => setShowEditBannerBarberShop(false)}
            className="cursor-pointer absolute top-1 right-1"
          >
            <IoIosClose className="text-4xl"></IoIosClose>
          </button>
          <h2 className="text-2xl font-bold mt-4">
            Adicione um Banner para a sua barbearia
          </h2>

          <button className="w-40 bg-secondary hover:bg-hover-secondary h-40 rounded-full flex flex-row justify-center items-center m-auto cursor-pointer">
            <MdOutlineFileUpload className="text-6xl" />
          </button>

          <button className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer">
            Selecionar Imagem
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
