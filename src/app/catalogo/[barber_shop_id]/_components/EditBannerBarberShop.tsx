"use client";

import { motion } from "motion/react";
import { AnimatePresence } from "motion/react";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { IoIosClose } from "react-icons/io";
import { MdOutlineFileUpload } from "react-icons/md";
import { ChangeEvent } from "react";
import { AddBannerBarberShop } from "@/lib/supabase/barberShop";
import { UpdateBannerBarberShop } from "@/lib/supabase/barberShop";
import { createClient } from "@/lib/supabase/client";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function EditBannerBarberShop({
  barberShopId,
  setBanner,
}: {
  barberShopId: string;
  setBanner: (newBanner: string) => void;
}) {
  const { setShowEditBannerBarberShop, showEditBannerBarberShop } =
    useBarberShopContext();
  const { setIsSucess, setMessage, setShowToastCorteJa, setIsError } =
    useToastCorteJaContext();
  const [isSending, setIsSending] = useState<boolean>(false);

  return (
    <AnimatePresence initial={false}>
      {showEditBannerBarberShop ? (
        <motion.div
          className="flex flex-col gap-3 items-center bg-surface rounded-lg max-sm:w-full w-[40%] shadow-lg p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-1000"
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

          <p className="font-extrabold text-zinc-500">
            A imagem deve conter um tamanho de 832x360
          </p>

          <label
            htmlFor="upload_image"
            className="w-40 bg-secondary hover:bg-hover-secondary h-40 rounded-full flex flex-rpw justify-center items-center m-auto cursor-pointer"
          >
            {isSending ? (
              <Spinner className="w-20 h-20 text-center text-black" />
            ) : (
              <MdOutlineFileUpload className="text-6xl text-center" />
            )}
          </label>
          <input
            id="upload_image"
            type="file"
            accept="image/*"
            className="absolute top-10000"
            onChange={async (e: ChangeEvent<HTMLInputElement>) => {
              if (e.target.files) {
                if (e.target.files[0].size > 4718592) {
                  setShowToastCorteJa(true);
                  setIsError(true);
                  setMessage("A imagem pode conter, no máximo, 4,5MB");
                  return;
                }

                setIsSending(true);

                if (e.target.files && e.target.files.length > 0) {
                  try {
                    const supabase = createClient();

                    const BannerExists = await supabase.storage
                      .from("banners-barbershop")
                      .exists(`${barberShopId}/banner-barbershop.png`);

                    if (BannerExists.error) {
                      setIsSending(false);
                      throw new Error();
                    }

                    if (BannerExists.data) {
                      const error = await UpdateBannerBarberShop(
                        e.target.files[0],
                        barberShopId,
                      );

                      if (error) {
                        setIsSending(false);
                        throw new Error();
                      }

                      setIsSending(false);
                      setIsSucess(true);
                      setMessage("Banner atualizado");
                      setShowToastCorteJa(true);
                      setBanner(URL.createObjectURL(e.target.files[0]));
                      setShowEditBannerBarberShop(false);
                      return;
                    } else {
                      const error = await AddBannerBarberShop(
                        e.target.files[0],
                        barberShopId,
                      );

                      if (error) {
                        setIsSending(false);
                        throw new Error();
                      }

                      const newBanner = await supabase
                        .from("barber_shop")
                        .select("banner_url")
                        .eq("barber_shop_id", barberShopId);

                      if (newBanner.data && newBanner.data.length > 0) {
                        setBanner(newBanner.data[0].banner_url);
                        setIsSending(false);
                        setIsSucess(true);
                        setMessage("Banner adicionado");
                        setShowToastCorteJa(true);
                        setShowEditBannerBarberShop(false);
                        return;
                      }
                    }
                  } catch {
                    setIsError(true);
                    setMessage("Ocorreu um erro, tente novamente");
                    setShowToastCorteJa(true);
                    setIsSending(false);
                  }
                }
              } else {
                setIsSending(false);
                setIsError(true);
                setMessage("Ocorreu um erro, tente novamente.");
                setShowToastCorteJa(true);
                setIsSending(false);
              }
            }}
          />

          <p className="font-extrabold text-zinc-500 mb-4">
            Clique para escolher o banner
          </p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
