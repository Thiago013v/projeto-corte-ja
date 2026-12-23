"use client";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { StateType } from "../../../lib/states/states";
import {
  SouthEast,
  South,
  CentralWest,
  NorthEast,
  North,
} from "../../../lib/states/states";
import useCadasterBarberShop from "../_hooks/useCadasterBarberShop";
import InputCorteJa from "@/components/ui/InputCorteJa";
import { Input } from "the-mask-input";
import { ChangeEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";
import { GoAlert } from "react-icons/go";
import { Spinner } from "@/components/ui/spinner";
import { createClient } from "@/lib/supabase/client";

export default function CardsCadasterBarberShop({
  isBarber,
  hasBarbershop,
  userId,
  barberShopId,
}: {
  isBarber: boolean;
  hasBarbershop: boolean;
  userId: string | undefined;
  barberShopId: string | undefined | null;
}) {
  const {
    Controller,
    control,
    errors,
    handleSubmit,
    getCep,
    onSubmit,
    error,
    isSending,
    isErrorCep,
    verifyCnpj,
    errorCnpj,
    isErrorBarberShopName,
    setIsErrorBarberShopName,
    isErrorBarberShopCity,
    isErrorBarberShopStreetAddress,
    setIsErrorBarberShopCity,
    setIsErrorBarberShopStreetAddress,
  } = useCadasterBarberShop();
  const { setShowToastCorteJa, setIsError, setMessage, showToastCorteJa } =
    useToastCorteJaContext();
  const router = useRouter();

  useEffect(() => {
    if (!isBarber) {
      setShowToastCorteJa(true);
      setIsError(true);
      setMessage(
        "Clientes não podem cadastrar barbearias, apenas barbeiros podem cadastrar barbearias",
      );
      router.push("/cadastro-usuario");
    }

    if (hasBarbershop) {
      setShowToastCorteJa(true);
      setIsError(true);
      setMessage("Você já tem uma barbearia cadastrada");
      router.push(`/catalogo/${barberShopId}`);
    }
  }, [
    showToastCorteJa,
    setIsError,
    setShowToastCorteJa,
    setMessage,
    isBarber,
    router,
    hasBarbershop,
    userId,
    barberShopId,
  ]);

  return (
    <div className="flex flex-col justify-center items-center w-full h-full gap-2">
      <form
        className="flex flex-col justify-center items-center w-full h-full gap-2"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col md:flex-row justify-center items-center w-full h-full gap-6">
          <div className="flex flex-col justify-center items-center gap-2 max-sm:w-full max-lg:w-[60%] lg:w-[30%] h-full bg-cards p-6 shadow-md rounded-md">
            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="barberShopName"
                className="text-2xl text-secondary font-bold"
              >
                Nome da Barbearia
              </label>

              {errors.barberShopName && (
                <p className="text-red-500">{errors.barberShopName.message}</p>
              )}

              {isErrorBarberShopName && (
                <p className="text-red-500">
                  O Nome pode conter, no máximo, 44 caracteres
                </p>
              )}

              <Controller
                name="barberShopName"
                control={control}
                render={({ field }) => (
                  <InputCorteJa
                    id={field.name}
                    name={field.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length >= 45) {
                        setIsErrorBarberShopName(true);
                        return;
                      }

                      setIsErrorBarberShopName(false);
                      field.onChange(e.target.value);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value}
                  ></InputCorteJa>
                )}
              ></Controller>
            </div>
            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="cnpj"
                className="text-2xl text-secondary font-bold"
              >
                CNPJ
              </label>

              {errorCnpj?.isError && (
                <p className="text-red-500">{errorCnpj.messageError}</p>
              )}
              {errors.cnpj && (
                <p className="text-red-500">{errors.cnpj.message}</p>
              )}

              <Controller
                name="cnpj"
                control={control}
                render={({ field }) => (
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={async (e: ChangeEvent<HTMLInputElement>) => {
                      field.onChange(e.target.value);

                      if (e.target.value.length === 18) {
                        const supabase = createClient();

                        const { data } = await supabase.auth.getUser();

                        const userInfo = await supabase
                          .from("users")
                          .select("full_name, cpf")
                          .eq("user_id", data.user?.id);

                        if (userInfo.data && userInfo.data.length > 0) {
                          const userFullNameFormated =
                            userInfo.data[0].full_name.toUpperCase();

                          const userCpf = userInfo.data[0].cpf
                            .replaceAll(".", "")
                            .replaceAll("-", "");

                          await verifyCnpj(
                            e.target.value,
                            userFullNameFormated,
                            userCpf,
                          );
                        }
                      }
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value.toUpperCase()}
                    className="h-10 bg-surface rounded-md border border-black p-2"
                    mask="cnpj"
                  ></Input>
                )}
              ></Controller>
            </div>

            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="cep"
                className="text-2xl text-secondary font-bold"
              >
                CEP
              </label>

              <Controller
                name="cep"
                control={control}
                render={({ field }) => (
                  <Input
                    id={field.name}
                    name={field.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      field.onChange(e.target.value);
                      getCep(e.target.value);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value}
                    mask="cep"
                    className="h-10 bg-surface rounded-md border border-black p-2"
                  ></Input>
                )}
              ></Controller>

              {errors.cep && (
                <p className="text-red-500">{errors.cep.message}</p>
              )}
              {isErrorCep?.isErrorCep && (
                <p className="text-red-500">{isErrorCep.messageError}</p>
              )}
            </div>
            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="name"
                className="text-2xl text-secondary font-bold"
              >
                Estado
              </label>

              {errors.state && (
                <p className="text-red-500">{errors.state.message}</p>
              )}

              <Controller
                name="state"
                control={control}
                render={({ field }) => (
                  <Select
                    placeholder="Selecione o estado"
                    className="bg-surface"
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    value={field.value}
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
                )}
              ></Controller>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-2 max-sm:w-full max-lg:w-[60%] lg:w-[30%] h-full bg-cards p-6 shadow-md rounded-md">
            <div className="flex flex-col gap-3 w-[70%]">
              <label
                htmlFor="city"
                className="text-2xl text-secondary font-bold"
              >
                Cidade
              </label>

              {errors.city && (
                <p className="text-red-500">{errors.city.message}</p>
              )}
              {isErrorBarberShopCity && (
                <p className="text-red-500">
                  O nome da cidade pode conter, no máximo, 100 caracteres
                </p>
              )}

              <Controller
                name="city"
                control={control}
                render={({ field }) => (
                  <InputCorteJa
                    id={field.name}
                    name={field.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length >= 101) {
                        setIsErrorBarberShopCity(true);
                        return;
                      }

                      setIsErrorBarberShopCity(false);
                      field.onChange(e.target.value);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value}
                  ></InputCorteJa>
                )}
              ></Controller>
            </div>
            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="address"
                className="text-2xl text-secondary font-bold"
              >
                Endereço
              </label>

              {errors.address && (
                <p className="text-red-500">{errors.address.message}</p>
              )}
              {isErrorBarberShopStreetAddress && (
                <p className="text-red-500">
                  O nome da rua pode conter, no máximo, 100 caracteres
                </p>
              )}

              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <InputCorteJa
                    id={field.name}
                    name={field.name}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length >= 101) {
                        setIsErrorBarberShopStreetAddress(true);
                        return;
                      }

                      setIsErrorBarberShopStreetAddress(false);
                      field.onChange(e.target.value);
                    }}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value}
                  ></InputCorteJa>
                )}
              ></Controller>
            </div>
            <div className="flex flex-col gap-2 w-[70%]">
              <label
                htmlFor="numberAddress"
                className="text-2xl text-secondary font-bold"
              >
                Número de Endereço
              </label>

              {errors.numberAddress && (
                <p className="text-red-500">{errors.numberAddress.message}</p>
              )}

              <Controller
                name="numberAddress"
                control={control}
                render={({ field }) => (
                  <InputCorteJa
                    id={field.name}
                    name={field.name}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    ref={field.ref}
                    value={field.value}
                  ></InputCorteJa>
                )}
              ></Controller>
            </div>
          </div>
        </div>

        <button
          className="flex flex-row justify-center p-2 bg-secondary text-surface font-bold text-2xl rounded-md hover:bg-hover-secondary cursor-pointer mt-3 max-sm:w-[90%] max-lg:w-[50%] lg:w-[25%] max-lg:mb-4"
          disabled={isSending ? true : false}
        >
          {isSending ? (
            <p className="flex flex-row justify-center items-center gap-2">
              <Spinner className="w-8 h-8"></Spinner>
              Cadastrando
            </p>
          ) : (
            <p>Cadastrar Barbearia</p>
          )}
        </button>
      </form>

      {error.messageError && (
        <p className="flex flex-row justify-center items-center gap-2 text-red-500 text-2xl font-bold">
          <GoAlert></GoAlert> {error.messageError}
        </p>
      )}
    </div>
  );
}
