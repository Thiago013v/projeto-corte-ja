"use client";

import Rating from "@mui/material/Rating";
import { LiaStarSolid } from "react-icons/lia";
import { FaEdit } from "react-icons/fa";
import useBarberShopContext from "../_hooks/useBarberShopContext";
import { ChangeEvent, useState, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import barberShopType from "../_type/barberShopType";
import { Suspense } from "react";
import RatingBarberShopComponent from "./RatingBarberShopComponent";
import {
  UpdateBarberShopName,
  updateCity,
  updateState,
  updateStreetAddress,
} from "@/lib/supabase/barberShop";
import { UpdateBarberShopCnpj } from "@/lib/supabase/barberShop";
import { UpdateBarberShopStreetNumber } from "@/lib/supabase/barberShop";
import EditDescription from "./EditDescription";
import EditAddressCard from "./EditAddressCard";
import BarberShopScheduleCard from "./BarbershopScheduleCard";
import EditScheduleCard from "./EditScheduleCard";
import AppointmentSchedulingCard from "./AppointmentSchedulingCard";
import EditBannerBarberShop from "./EditBannerBarberShop";
import { Input } from "the-mask-input";
import { verifyIsUserAuthenticated } from "@/lib/supabase/user";
import { redirect } from "next/navigation";
import BarberAppointmentsCard from "./BarberAppointmentsCard";
import useUserAppointmentContext from "@/app/_hooks/useUserAppointmentContext";
import ToastCorteJa from "@/components/notification/ToastCorteJa";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";
import CepType from "@/app/cadastro-barbearia/_type/type";
import { AddressType } from "../_type/barberShopType";
import { getNewAddress } from "@/lib/supabase/barberShop";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { StateType } from "../../../../lib/states/states";
import {
  SouthEast,
  South,
  CentralWest,
  NorthEast,
  North,
} from "../../../../lib/states/states";
import { Key } from "react";

export default function BarberShopContent({
  isBarber,
  barberShop,
  userRating,
  barberShopId,
  isBarberShopOwner,
}: {
  isBarber: boolean;
  isBarberShopOwner: boolean;
  barberShop: barberShopType | null;
  userRating: number;
  barberShopId: string;
}) {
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
    setShowBarberAppointmentsCard,
    showBarberAppointmentsCard,
  } = useBarberShopContext();

  const { showUserAppointmentCard } = useUserAppointmentContext();

  const { setIsSucess, setMessage, setShowToastCorteJa } =
    useToastCorteJaContext();

  const [newRating, setNewRating] = useState<number>(userRating ?? 0);
  const [nameBarber, setNameBarber] = useState<string | undefined>(
    barberShop?.barber_shop_name,
  );
  const refBarberShopName = useRef<HTMLInputElement | null>(null);
  const refBarberShopCnpj = useRef<HTMLInputElement | null>(null);
  const refBarberShopCep = useRef<HTMLInputElement | null>(null);
  const refBarberShopStreetNumber = useRef<HTMLInputElement | null>(null);
  const refBarberShopCity = useRef<HTMLInputElement | null>(null);
  const refBarberShopStreetAddress = useRef<HTMLInputElement | null>(null);
  const [barberShopCnpj, setBarberShopCnpj] = useState<string | undefined>(
    barberShop?.cnpj,
  );
  const [barberShopCep, setBarberShopCep] = useState<string | undefined>(
    barberShop?.cep,
  );
  const [barberShopStreetNumber, setBarberShopStreetNumber] = useState<
    string | undefined
  >(barberShop?.street_number);
  const [errorBarberShopCnpj, setErrorBarberShopCnpj] = useState<{
    isError: boolean;
    message: string;
  }>();
  const [errorBarberShopCep, setErrorBarberShopCep] = useState<{
    isError: boolean;
    message: string;
  }>();
  const [errorBarberShopName, setErrorBarberShopName] = useState<{
    setShowIsError: boolean;
    message: string;
  }>();
  const [description, setDescription] = useState<string | undefined>(
    barberShop?.description ?? "",
  );

  const [banner, setBanner] = useState<string | undefined>(
    barberShop?.banner_url ?? "",
  );
  const [newAddress, setNewAddress] = useState<AddressType | null | undefined>(
    null,
  );
  const [newStreetAddress, setNewStreetAddress] = useState<string | undefined>(
    barberShop?.street_address ?? "",
  );
  const [newCity, setNewCity] = useState<string | undefined>(
    barberShop?.city ?? "",
  );
  const [newState, setNewState] = useState<string | undefined>(
    barberShop?.state ?? "",
  );
  const [errorCity, setErrorCity] = useState<{
    isError: boolean;
    message: string;
  }>();
  const [errorStreetAddress, setErrorStreetAddress] = useState<{
    isError: boolean;
    message: string;
  }>();
  const [errorState, setErrorState] = useState<{
    isError: boolean;
    message: string;
  }>();
  const [isEditState, setIsEditState] = useState<boolean>(false);

  return (
    <>
      <ToastCorteJa />

      <EditDescription
        barberShopId={barberShopId}
        originalDescription={description ?? ""}
        setDescription={setDescription}
      ></EditDescription>
      <EditAddressCard
        barberShopId={barberShopId}
        address={newAddress}
        setCity={setNewCity}
        setBarberShopCep={setBarberShopCep}
        oldCep={barberShop?.cep}
        setState={setNewState}
        setStreetAddress={setNewStreetAddress}
      ></EditAddressCard>
      <BarberShopScheduleCard
        barberShopId={barberShopId}
      ></BarberShopScheduleCard>
      <EditScheduleCard barberShopId={barberShopId}></EditScheduleCard>
      <AppointmentSchedulingCard
        barberShopId={barberShopId}
      ></AppointmentSchedulingCard>
      <EditBannerBarberShop
        barberShopId={barberShopId}
        setBanner={setBanner}
        banner={banner}
      ></EditBannerBarberShop>
      <BarberAppointmentsCard
        barberShopId={barberShopId}
      ></BarberAppointmentsCard>

      <Suspense fallback={<p>Carregando...</p>}>
        <main
          className={`flex flex-col w-full h-full ${
            (showScheduleCard ||
              showEditDescriptionCard ||
              showEditAddressCard ||
              showBarberShopScheduleCard ||
              showEditScheduleCard ||
              showAppointmentSchedulingCard ||
              showEditBannerBarberShop ||
              showBarberAppointmentsCard ||
              showUserAppointmentCard) &&
            "blur-md brightness-50 pointer-events-none select-none"
          }`}
        >
          <section
            className={`w-full flex max-sm:flex-row flex-col ${isBarber && isBarberShopOwner ? "justify-between" : "justify-end"}  items-end p-3 ${banner ? "w-full h-48 sm:h-56 md:h-64 lg:aspect-4/1 lg:h-auto bg-cover bg-center bg-no-repeat" : "bg-zinc-400"}`}
            style={{
              backgroundImage: `url('${banner}')`,
            }}
          >
            {isBarber && isBarberShopOwner && (
              <button
                className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer"
                onClick={() => setShowEditBannerBarberShop(true)}
              >
                Editar Banner
              </button>
            )}
            <Rating
              readOnly={true}
              value={barberShop?.rating}
              icon={<LiaStarSolid />}
              emptyIcon={<LiaStarSolid className="text-zinc-300" />}
            ></Rating>
          </section>
          <section className="flex max-sm:flex-col flex-row justify-between w-full pl-4 pr-4 mt-4">
            <div className="flex flex-col w-full">
              {isBarber && isBarberShopOwner ? (
                <div className="flex flex-row items-center">
                  <input
                    className="text-3xl w-73"
                    value={nameBarber}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length >= 45) {
                        setErrorBarberShopName({
                          setShowIsError: true,
                          message:
                            "O nome pode conter, no máximo, 44 caracteres",
                        });

                        return;
                      }

                      setErrorBarberShopName({
                        setShowIsError: false,
                        message: "",
                      });
                      setNameBarber(e.target.value);
                    }}
                    ref={refBarberShopName}
                    onBlur={async (e: ChangeEvent<HTMLInputElement>) => {
                      if (!e.target.value) {
                        setNameBarber(barberShop?.barber_shop_name);
                        return;
                      }

                      if (e.target.value === barberShop?.barber_shop_name) {
                        return;
                      }

                      if (nameBarber && nameBarber.length > 44) {
                        return;
                      }

                      const error = await UpdateBarberShopName(
                        barberShopId,
                        nameBarber,
                      );

                      if (error) {
                        setErrorBarberShopName({
                          setShowIsError: true,
                          message:
                            "Não foi possível atualizar o nome da barbearia, tente novamente.",
                        });
                        return;
                      }

                      setIsSucess(true);
                      setMessage("Sua barbearia teve o nome alterado");
                      setShowToastCorteJa(true);
                    }}
                  ></input>
                  <button className="cursor-pointer">
                    <FaEdit
                      className="text-2xl"
                      onClick={() => refBarberShopName.current?.focus()}
                    />
                  </button>

                  {errorBarberShopName?.setShowIsError && (
                    <p className="text-red-500">
                      {errorBarberShopName.message}
                    </p>
                  )}
                </div>
              ) : (
                <h1 className="text-3xl max-sm:text-center">
                  {barberShop?.barber_shop_name}
                </h1>
              )}
              <div className="flex flex-row items-center mt-4 gap-2">
                <h2 className="flex flex-row">Avalie essa barbearia:</h2>

                <RatingBarberShopComponent
                  barberShopId={barberShopId}
                  newRating={newRating}
                  setNewRating={setNewRating}
                  isBarber={isBarber}
                ></RatingBarberShopComponent>
              </div>
              <article className="flex flex-col gap-2 w-[80%] mt-4">
                {!description && (
                  <h2 className="text-2xl mb-2">Sem Descrição</h2>
                )}
                {description && <p className="text-2xl">Descrição:</p>}
                {description && <p className="mb-2">{description}</p>}
                {isBarber && isBarberShopOwner && (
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
                {isBarber && isBarberShopOwner ? (
                  <div className="flex flex-row justify-center items-center">
                    <h2 className="mr-2">CNPJ:</h2>
                    <Input
                      mask="cnpj"
                      value={barberShopCnpj}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        setBarberShopCnpj(e.target.value.toUpperCase())
                      }
                      ref={refBarberShopCnpj}
                      onBlur={async (e: ChangeEvent<HTMLInputElement>) => {
                        if (e.target.value === barberShop?.cnpj) {
                          setErrorBarberShopCnpj({
                            isError: false,
                            message: "",
                          });
                          return;
                        }

                        if (barberShopCnpj && barberShopCnpj.length < 18) {
                          setErrorBarberShopCnpj({
                            isError: true,
                            message: "CNPJ tem que conter 18 caracteres",
                          });
                          return;
                        }

                        const isValidCnpj = await UpdateBarberShopCnpj(
                          barberShopId,
                          barberShopCnpj,
                        );

                        if (isValidCnpj?.isError) {
                          setErrorBarberShopCnpj({
                            isError: true,
                            message: isValidCnpj.messageError,
                          });

                          return;
                        }

                        setErrorBarberShopCnpj({ isError: false, message: "" });
                        setIsSucess(true);
                        setMessage("CNPJ atualizado");
                        setShowToastCorteJa(true);
                      }}
                    />
                    <button className="cursor-pointer">
                      <FaEdit
                        className="text-2xl"
                        onClick={() => {
                          refBarberShopCnpj.current?.focus();
                        }}
                      />
                    </button>

                    {errorBarberShopCnpj?.isError && (
                      <span className="text-red-500 text-[0.8rem] ml-4">
                        {errorBarberShopCnpj.message}
                      </span>
                    )}
                  </div>
                ) : (
                  <h2>CNPJ: {barberShop?.cnpj}</h2>
                )}
              </div>
            </div>
            <aside className="flex flex-col items-center md:items-end w-full h-full max-sm:mt-8">
              <div className="flex flex-col max-sm:justify-center max-sm:items-center gap-4 max-sm:mt-4 h-full">
                <div className="flex flex-row justify-start items-center gap-4">
                  {!isBarberShopOwner && (
                    <button
                      className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px] sm:text-[1.1rem] cursor-pointer w-[137.633px]"
                      onClick={async () => {
                        const isUserAuthenticated =
                          await verifyIsUserAuthenticated();

                        if (isUserAuthenticated) {
                          setShowAppointmentSchedulingCard(true);
                        } else {
                          redirect("/login");
                        }
                      }}
                    >
                      Horários
                    </button>
                  )}

                  {isBarber && isBarberShopOwner && (
                    <div className="flex max-sm:flex-col flex-row items-center gap-4 w-full h-full">
                      <button
                        className="bg-secondary p-2 pl-4 pr-4 rounded-md text-surface hover:bg-hover-secondary text-[15px]  cursor-pointer w-full"
                        onClick={() => setShowBarberAppointmentsCard(true)}
                      >
                        Agendamentos
                      </button>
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
                <div className="flex flex-col max-sm:justify-center max-sm:items-center gap-4">
                  <h2 className="text-2xl">Endereço:</h2>
                  <div className="flex flex-row gap-2 mt-4">
                    {isBarber && isBarberShopOwner ? (
                      <div className="flex flex-row">
                        <div className="flex flex-row justify-center items-center gap-4">
                          <h3>CEP:</h3>
                          <Input
                            className="w-20"
                            mask="cep"
                            itemRef="refBarberShopCep"
                            value={barberShopCep}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              setBarberShopCep(e.target.value);
                            }}
                            onBlur={async (
                              e: ChangeEvent<HTMLInputElement>,
                            ) => {
                              if (e.target.value.length < 9) {
                                setBarberShopCep(barberShop?.cep);
                                return;
                              }

                              if (barberShopCep) {
                                const response = await fetch(
                                  `https://viacep.com.br/ws/${barberShopCep.replace("-", "")}/json/`,
                                );
                                const dataCep: CepType = await response.json();

                                if (dataCep.erro) {
                                  setErrorBarberShopCep({
                                    isError: true,
                                    message: "CEP não encontrado",
                                  });
                                  return;
                                }

                                if (
                                  barberShopCep &&
                                  barberShopCep.length === 9
                                ) {
                                  const supabase = createClient();

                                  const { data } = await supabase
                                    .from("barber_shop")
                                    .select("cep")
                                    .eq("barber_shop_id", barberShopId);

                                  if (data && data.length > 0) {
                                    if (data[0].cep === e.target.value) {
                                      setShowEditAddressCard(false);
                                      return;
                                    } else {
                                      setErrorBarberShopCep({
                                        isError: false,
                                        message: "",
                                      });
                                      const address: AddressType | undefined =
                                        await getNewAddress(
                                          barberShopCep,
                                          barberShopId,
                                        );

                                      setNewAddress(address);

                                      setShowEditAddressCard(true);
                                    }
                                  }
                                  return;
                                } else {
                                  setShowEditAddressCard(false);
                                  return;
                                }
                              }
                            }}
                            ref={refBarberShopCep}
                          />
                          <button className="cursor-pointer">
                            <FaEdit
                              className="text-2xl"
                              onClick={() => {
                                refBarberShopCep.current?.focus();
                                setErrorBarberShopCep({
                                  isError: false,
                                  message: "",
                                });
                              }}
                            />
                          </button>
                          {errorBarberShopCep?.isError && (
                            <span className="text-red-500 text-[0.8rem] ml-4">
                              {errorBarberShopCep.message}
                            </span>
                          )}
                        </div>
                      </div>
                    ) : (
                      <h2>CEP: {barberShop?.cep}</h2>
                    )}
                  </div>
                  {isBarber && isBarberShopOwner && isEditState ? (
                    <div className="flex flex-row items-center gap-4">
                      <h3>Estado:</h3>
                      <Select
                        placeholder="Selecione o estado"
                        className="bg-surface"
                        value={newState}
                        onChange={async (e: Key | null) => {
                          if (
                            e?.toLocaleString().toLowerCase() ===
                            barberShop?.state
                          ) {
                            setNewState(barberShop?.state);
                            return;
                          } else {
                            setNewState(e?.toLocaleString().toLowerCase());
                          }

                          const error = await updateState(
                            barberShopId,
                            e?.toLocaleString().toLowerCase(),
                          );

                          if (error) {
                            setErrorState({
                              isError: true,
                              message: "Ocorreu um erro, tente novamente",
                            });

                            return;
                          }

                          setIsSucess(true);
                          setMessage("Estado atualizado");
                          setShowToastCorteJa(true);
                          setIsEditState(false);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue></SelectValue>
                        </SelectTrigger>
                        <SelectContent className="shadow-md bg-surface">
                          <SelectGroup>
                            <SelectLabel className="text-zinc-400 font-bold">
                              Norte
                            </SelectLabel>
                            {North.map((currentState: StateType) => (
                              <SelectItem
                                key={currentState.value}
                                id={currentState.value}
                                className="hover:bg-hover-secondary"
                              >
                                {currentState.state}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          <SelectGroup>
                            <SelectLabel className="text-zinc-400 font-bold">
                              Nordeste
                            </SelectLabel>
                            {NorthEast.map((currentState: StateType) => (
                              <SelectItem
                                key={currentState.value}
                                id={currentState.value}
                                className="hover:bg-hover-secondary"
                              >
                                {currentState.state}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          <SelectGroup>
                            <SelectLabel className="text-zinc-400 font-bold">
                              Centro-Oeste
                            </SelectLabel>
                            {CentralWest.map((currentState: StateType) => (
                              <SelectItem
                                key={currentState.value}
                                id={currentState.value}
                                className="hover:bg-hover-secondary"
                              >
                                {currentState.state}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          <SelectGroup>
                            <SelectLabel className="text-zinc-400 font-bold">
                              Sudeste
                            </SelectLabel>
                            {SouthEast.map((currentState: StateType) => (
                              <SelectItem
                                key={currentState.value}
                                id={currentState.value}
                                className="hover:bg-hover-secondary"
                              >
                                {currentState.state}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                          <SelectGroup>
                            <SelectLabel className="text-zinc-400 font-bold">
                              Sul
                            </SelectLabel>
                            {South.map((currentState: StateType) => (
                              <SelectItem
                                key={currentState.value}
                                id={currentState.value}
                                className="hover:bg-hover-secondary"
                              >
                                {currentState.state}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {errorState?.isError && (
                        <p className="text-red-500">{errorState.message}</p>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-row items-center gap-3">
                      <h3>Estado: {newState?.toUpperCase()}</h3>
                      <button className="cursor-pointer">
                        <FaEdit
                          className="text-2xl"
                          onClick={() => {
                            setIsEditState(true);
                          }}
                        />
                      </button>
                    </div>
                  )}
                  {isBarber && isBarberShopOwner ? (
                    <div className="flex flex-row items-center gap-4">
                      <h3>Cidade:</h3>
                      <input
                        type="text"
                        value={newCity}
                        className="w-30"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          if (e.target.value.length >= 101) {
                            setErrorCity({
                              isError: true,
                              message:
                                "O nome da cidade pode conter, no máximo, 100 caracteres ",
                            });

                            return;
                          }

                          setNewCity(e.target.value);
                          setErrorCity({ isError: false, message: "" });
                        }}
                        onBlur={async (e: ChangeEvent<HTMLInputElement>) => {
                          if (!e.target.value) {
                            setNewCity(barberShop?.city);

                            return;
                          }

                          if (e.target.value === barberShop?.city) {
                            return;
                          }

                          const error = await updateCity(barberShopId, newCity);

                          if (error) {
                            setErrorCity({
                              isError: true,
                              message: "Ocorreu um erro, tente novamente",
                            });
                            return;
                          }

                          setIsSucess(true);
                          setMessage("Cidade atualizada");
                          setShowToastCorteJa(true);
                        }}
                        ref={refBarberShopCity}
                      />
                      <button className="cursor-pointer">
                        <FaEdit
                          className="text-2xl"
                          onClick={() => {
                            refBarberShopCity.current?.focus();
                          }}
                        />
                      </button>
                      {errorCity?.isError && (
                        <p className="text-red-500">{errorCity.message}</p>
                      )}
                    </div>
                  ) : (
                    <h3>Cidade: {newCity}</h3>
                  )}
                  {isBarber && isBarberShopOwner ? (
                    <div className="flex flex-row items-center gap-4">
                      <h3>Rua:</h3>
                      <input
                        type="text"
                        value={newStreetAddress}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          if (e.target.value.length >= 101) {
                            setErrorStreetAddress({
                              isError: true,
                              message:
                                "O nome da rua pode conter, no máximo, 100 caracteres ",
                            });

                            return;
                          }

                          setNewStreetAddress(e.target.value);
                          setErrorStreetAddress({
                            isError: false,
                            message: "",
                          });
                        }}
                        onBlur={async (e: ChangeEvent<HTMLInputElement>) => {
                          if (!e.target.value) {
                            setNewStreetAddress(barberShop?.street_address);

                            return;
                          }

                          if (e.target.value === barberShop?.street_address) {
                            return;
                          }

                          const error = await updateStreetAddress(
                            barberShopId,
                            newStreetAddress,
                          );

                          if (error) {
                            setErrorStreetAddress({
                              isError: true,
                              message: "Ocorreu um erro, tente novamente",
                            });
                            return;
                          }

                          setIsSucess(true);
                          setMessage("Rua atualizada");
                          setShowToastCorteJa(true);
                        }}
                        ref={refBarberShopStreetAddress}
                      />
                      <button className="cursor-pointer">
                        <FaEdit
                          className="text-2xl"
                          onClick={() => {
                            refBarberShopStreetAddress.current?.focus();
                          }}
                        />
                      </button>
                      {errorStreetAddress?.isError && (
                        <p className="text-red-500">
                          {errorStreetAddress.message}
                        </p>
                      )}
                    </div>
                  ) : (
                    <h3>Rua: {newStreetAddress}</h3>
                  )}
                  {isBarber && isBarberShopOwner ? (
                    <div className="flex flex-row items-center gap-4">
                      <h3>Número de Endereço:</h3>
                      <input
                        type="text"
                        value={barberShopStreetNumber}
                        className="w-20"
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          setBarberShopStreetNumber(e.target.value);
                        }}
                        onBlur={async (e: ChangeEvent<HTMLInputElement>) => {
                          if (!e.target.value) {
                            setBarberShopStreetNumber("s/n");
                          }

                          if (e.target.value === barberShop?.street_number) {
                            return;
                          }

                          const error = await UpdateBarberShopStreetNumber(
                            barberShopId,
                            barberShopStreetNumber,
                          );

                          if (error) {
                            console.log(error);

                            return;
                          }

                          setIsSucess(true);
                          setMessage("Número de endereço atualizado");
                          setShowToastCorteJa(true);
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
              </div>
            </aside>
          </section>
        </main>
      </Suspense>
    </>
  );
}
