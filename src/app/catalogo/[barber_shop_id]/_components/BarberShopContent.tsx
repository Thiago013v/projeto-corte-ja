"use client";

import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import { FaEdit } from "react-icons/fa";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { ChangeEvent, use, useEffect, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import barberShopType from "../_type/barberShopType";
import { Suspense } from "react";
import RatingBarberShopComponent from "./RatingBarberShopComponent";
import { UpdateBarberShopName } from "@/lib/supabase/barberShop";
import { UpdateBarberShopCnpj } from "@/lib/supabase/barberShop";
import { UpdateBarberShopStreetNumber } from "@/lib/supabase/barberShop";
import EditDescription from "./EditDescription";
import EditAddressCard from "./EditAddressCard";
import BarberShopScheduleCard from "./BarbershopScheduleCard";
import EditScheduleCard from "./EditScheduleCard";
import AppointmentSchedulingCard from "./AppointmentSchedulingCard";
import EditBannerBarberShop from "./EditBannerBarberShop";
import { Input } from "the-mask-input";

export default function BarberShopContent({
  params,
  isBarber,
}: {
  params: Promise<{ barber_shop_id: string }>;
  isBarber: boolean;
}) {
  const { barber_shop_id } = use(params);
  const {
    showScheduleCard,
    showEditDescriptionCard,
    setShowEditDescriptionCard,
    setShowEditAddressCard,
    showEditAddressCard,
    showBarberShopScheduleCard,
    setShowBarberShopScheduleCard,
    showEditScheduleCard,
    setShowEditScheduleCard,
    setShowAppointmentSchedulingCard,
    showAppointmentSchedulingCard,
    showEditBannerBarberShop,
    setShowEditBannerBarberShop,
  } = useBarberShopContext();
  const [barberShop, setBarberShop] = useState<barberShopType | null>(null);
  const [ratingBarberShop, setRatingBarberShop] = useState<number>(0);
  const [newRating, setNewRating] = useState<number>(0);
  const [nameBarber, setNameBarber] = useState<string>("");
  const refBarberShopName = useRef<HTMLInputElement | null>(null);
  const refBarberShopCnpj = useRef<HTMLInputElement | null>(null);
  const refBarberShopCep = useRef<HTMLInputElement | null>(null);
  const refBarberShopStreetNumber = useRef<HTMLInputElement | null>(null);
  const [barberShopCnpj, setBarberShopCnpj] = useState<string>("");
  const [barberShopCep, setBarberShopCep] = useState<string>("");
  const [bannerBarberShop, setBannerBarberShop] = useState<string>("");
  const [barberShopStreetNumber, setBarberShopStreetNumber] =
    useState<string>("");
  const [isErrorBarberShopCnpj, setIsErrorBarberShopCnpj] =
    useState<boolean>(false);
  const [isErrorBarberShopCep, setIsErrorBarberShopCep] =
    useState<boolean>(false);

  useEffect(() => {
    async function getBarberShop() {
      const supabase = createClient();

      const { data } = await supabase
        .from("barber_shop")
        .select("*")
        .eq("barber_shop_id", barber_shop_id);

      const user = await supabase.auth.getUser();

      const ratingUser = await supabase
        .from("rating_barber_shop")
        .select("*")
        .eq("barber_shop_id", barber_shop_id)
        .eq("user_id", user.data.user?.id);

      const barberShopInfo = await supabase
        .from("barber_shop")
        .select("*")
        .eq("barber_shop_id", barber_shop_id);

      const bannerBarberShopInfo = supabase.storage
        .from("banners-barbershop")
        .getPublicUrl(`${barber_shop_id}/banner-barbershop.png`);

      if (data) {
        const BarberShopObject: barberShopType = data[0];

        if (barberShop?.rating) {
          setRatingBarberShop(barberShop.rating);
        }

        if (ratingUser.data) {
          setNewRating(ratingUser?.data[0]?.rating ?? 0);
        }

        if (barberShopInfo.data && barberShopInfo.data.length > 0) {
          setNameBarber(barberShopInfo?.data[0]?.barber_shop_name);
          setBarberShopCnpj(barberShopInfo.data[0]?.cnpj);
          setBarberShopCep(barberShopInfo.data[0]?.cep);
          setBarberShopStreetNumber(barberShopInfo.data[0]?.street_number);
        }

        if (bannerBarberShopInfo && bannerBarberShopInfo.data) {
          setBannerBarberShop(bannerBarberShopInfo.data.publicUrl);
        }

        setBarberShop(BarberShopObject);
      }

      return;
    }

    getBarberShop();
  }, [barber_shop_id, barberShop?.rating]);

  return (
    <>
      <EditDescription barberShopId={barber_shop_id}></EditDescription>
      <EditAddressCard
        barberShopId={barber_shop_id}
        newCep={barberShopCep}
      ></EditAddressCard>
      <BarberShopScheduleCard
        barberShopId={barber_shop_id}
      ></BarberShopScheduleCard>
      <EditScheduleCard barberShopId={barber_shop_id}></EditScheduleCard>
      <AppointmentSchedulingCard
        barberShopId={barber_shop_id}
      ></AppointmentSchedulingCard>
      <EditBannerBarberShop
        barberShopId={barber_shop_id}
      ></EditBannerBarberShop>

      <Suspense fallback={<p>Carregando...</p>}>
        <main
          className={`flex flex-col w-full h-full ${
            (showScheduleCard ||
              showEditDescriptionCard ||
              showEditAddressCard ||
              showBarberShopScheduleCard ||
              showEditScheduleCard ||
              showAppointmentSchedulingCard ||
              showEditBannerBarberShop) &&
            "blur-md brightness-50 pointer-events-none select-none"
          }`}
        >
          <section
            className={`w-full h-90 flex flex-col ${isBarber ? "justify-between" : "justify-end"}  items-end p-3 ${bannerBarberShop ? "bg-size-[100%_100%] bg-no-repeat bg-cente" : "bg-zinc-400"}`}
            style={{
              backgroundImage: `${bannerBarberShop && `url('${bannerBarberShop}')`}`,
            }}
          >
            {isBarber && (
              <button
                className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer"
                onClick={() => setShowEditBannerBarberShop(true)}
              >
                Editar Banner
              </button>
            )}
            <Rating
              readOnly={true}
              value={ratingBarberShop}
              icon={<LiaStarSolid />}
              emptyIcon={<LiaStarSolid className="text-zinc-300" />}
            ></Rating>
          </section>
          <section className="flex max-sm:flex-col flex-row justify-between w-full pl-4 pr-4 mt-4">
            <div className="flex flex-col w-full">
              {isBarber ? (
                <div className="flex flex-row items-center">
                  <input
                    className="text-3xl max-md:w-full w-80"
                    value={nameBarber}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setNameBarber(e.target.value)
                    }
                    ref={refBarberShopName}
                    onBlur={async () => {
                      const supabase = createClient();

                      const { data } = await supabase.auth.getUser();

                      await UpdateBarberShopName(
                        data.user?.id,
                        barber_shop_id,
                        nameBarber,
                      );
                    }}
                  ></input>
                  <button className="cursor-pointer">
                    <FaEdit
                      className="text-2xl"
                      onClick={() => refBarberShopName.current?.focus()}
                    />
                  </button>
                </div>
              ) : (
                <h1 className="text-3xl max-sm:text-center">
                  {barberShop?.barber_shop_name}
                </h1>
              )}
              <div className="flex flex-row items-center mt-4 gap-2">
                <h2 className="flex flex-row">Avalie essa barbearia:</h2>

                <RatingBarberShopComponent
                  barberShopId={barber_shop_id}
                  newRating={newRating}
                  setNewRating={setNewRating}
                  isBarber={isBarber}
                ></RatingBarberShopComponent>
              </div>
              <article className="flex flex-col gap-2 w-[80%] mt-4">
                <h2 className="text-2xl">Descrição:</h2>
                <p>{barberShop?.description}</p>
                {isBarber && (
                  <button
                    className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-[174.667px]"
                    onClick={() => {
                      setShowEditDescriptionCard(true);
                    }}
                  >
                    Editar Descrição
                  </button>
                )}
              </article>
              <div className="flex flex-row gap-2 mt-4">
                {isBarber ? (
                  <div className="flex flex-row justify-center items-center">
                    <h2 className="mr-2">CNPJ:</h2>
                    <Input
                      mask="cnpj"
                      value={barberShopCnpj}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setBarberShopCnpj(e.target.value.toUpperCase())
                      }
                      ref={refBarberShopCnpj}
                      onBlur={async () => {
                        if (barberShopCnpj.length < 18) {
                          setIsErrorBarberShopCnpj(true);
                          return;
                        }

                        const supabase = createClient();

                        const { data } = await supabase.auth.getUser();

                        await UpdateBarberShopCnpj(
                          data.user?.id,
                          barber_shop_id,
                          barberShopCnpj,
                        );
                      }}
                    />
                    <button className="cursor-pointer">
                      <FaEdit
                        className="text-2xl"
                        onClick={() => {
                          refBarberShopCnpj.current?.focus();
                          setIsErrorBarberShopCnpj(false);
                        }}
                      />
                    </button>

                    {isErrorBarberShopCnpj && (
                      <span className="text-red-500 text-[0.8rem] ml-4">
                        *O CNPJ deve conter 14 caracteres
                      </span>
                    )}
                  </div>
                ) : (
                  <h2>CNPJ: {barberShop?.cnpj}</h2>
                )}
              </div>
            </div>
            <aside className="flex flex-col items-center md:items-end w-full h-full max-sm:mt-8">
              <div className="flex flex-col max-sm:justify-center max-sm:items-center gap-4 max-sm:mt-4">
                <div className="flex flex-row justify-start items-center gap-4">
                  {!isBarber && (
                    <button
                      className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-[137.633px]"
                      onClick={() => setShowAppointmentSchedulingCard(true)}
                    >
                      Horários
                    </button>
                  )}

                  {isBarber && (
                    <div className="flex flex-row justify-center items-center gap-4">
                      <button
                        className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px]  cursor-pointer w-full"
                        onClick={() => setShowEditScheduleCard(true)}
                      >
                        Editar Horários
                      </button>
                      <button
                        className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] cursor-pointer w-full"
                        onClick={() => setShowBarberShopScheduleCard(true)}
                      >
                        Adicionar novo horário
                      </button>
                    </div>
                  )}
                </div>
                <h2 className="text-2xl">Endereço:</h2>
                <div className="flex flex-row gap-2 mt-4">
                  {isBarber ? (
                    <div className="flex flex-col">
                      {isErrorBarberShopCep && (
                        <span className="text-red-500 text-[0.8rem] ml-4">
                          *O CEP deve conter 8 caracteres
                        </span>
                      )}
                      <div className="flex flex-row justify-center items-center gap-4">
                        <h3>CEP:</h3>
                        <Input
                          className="w-20"
                          mask="cep"
                          value={barberShopCep}
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            setBarberShopCep(e.target.value)
                          }
                          onBlur={async () => {
                            if (barberShopCep.length === 9) {
                              const supabase = createClient();

                              const { data } = await supabase
                                .from("barber_shop")
                                .select("cep")
                                .eq("barber_shop_id", barber_shop_id);

                              if (data && data.length > 0) {
                                if (data[0].cep === barberShopCep) {
                                  setShowEditAddressCard(false);
                                  return;
                                } else {
                                  setShowEditAddressCard(true);
                                }
                              }

                              return;
                            } else {
                              setShowEditAddressCard(false);
                              return;
                            }
                          }}
                          ref={refBarberShopCep}
                        />
                        <button className="cursor-pointer">
                          <FaEdit
                            className="text-2xl"
                            onClick={() => {
                              refBarberShopCep.current?.focus();
                              setIsErrorBarberShopCep(false);
                            }}
                          />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <h2>CEP: {barberShop?.cep}</h2>
                  )}
                </div>
                <h3>Estado: {barberShop?.state.toUpperCase()}</h3>
                <h3>Cidade: {barberShop?.city}</h3>
                <h3>Rua: {barberShop?.street_address}</h3>
                {isBarber ? (
                  <div className="flex flex-row items-center gap-4">
                    <h3>Número de Endereço:</h3>
                    <input
                      className="w-10"
                      type="text"
                      value={barberShopStreetNumber}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setBarberShopStreetNumber(e.target.value)
                      }
                      onBlur={async () => {
                        const supabase = createClient();

                        const { data } = await supabase.auth.getUser();

                        await UpdateBarberShopStreetNumber(
                          data.user?.id,
                          barber_shop_id,
                          barberShopStreetNumber,
                        );
                      }}
                      ref={refBarberShopStreetNumber}
                    />
                    <button className="cursor-pointer">
                      <FaEdit
                        className="text-2xl"
                        onClick={() => {
                          refBarberShopStreetNumber.current?.focus();
                        }}
                      />
                    </button>
                  </div>
                ) : (
                  <h3>Número de Endereço: {barberShop?.street_number}</h3>
                )}
              </div>
            </aside>
          </section>
        </main>
      </Suspense>
    </>
  );
}
