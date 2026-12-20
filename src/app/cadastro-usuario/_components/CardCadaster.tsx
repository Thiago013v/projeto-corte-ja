"use client";

import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";
import { IoEyeOff } from "react-icons/io5";
import { IoEye } from "react-icons/io5";
import { ChangeEvent, useState } from "react";
import { useCadaster } from "../_hooks/useCadaster";
import InputCorteJa from "@/components/ui/InputCorteJa";
import { GoAlert } from "react-icons/go";
import Input from "the-mask-input";

export default function CardCadaster() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const {
    Controller,
    control,
    handleSubmit,
    onSubmit,
    errors,
    isSending,
    isSend,
    role,
    setRole,
    error,
    verifyCpf,
    errorCpf,
  } = useCadaster();

  return (
    <div className="flex flex-col justify-center items-center gap-2 bg-cards w-[95%] max-sm:mt-5 lg:w-[30%] p-6 shadow-md rounded-md">
      <h1 className="text-5xl text-secondary font-bold mb-4">Cadastro</h1>

      {error.messageError && (
        <p className="flex flex-row justify-center items-center gap-2 text-red-500 text-[0.9rem]">
          <GoAlert></GoAlert> {error.messageError}
        </p>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col justify-center items-center w-full gap-3"
      >
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-col">
            {errors.fullName && (
              <span className="text-red-500">{errors.fullName.message}</span>
            )}
            <label htmlFor="name" className="text-2xl text-secondary font-bold">
              Nome Completo
            </label>
          </div>
          <Controller
            name="fullName"
            control={control}
            render={({ field }) => (
              <InputCorteJa
                name={field.name}
                id={field.name}
                value={field.value}
                ref={field.ref}
                onChange={field.onChange}
                onBlur={field.onBlur}
              ></InputCorteJa>
            )}
          ></Controller>
        </div>
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-col">
            {errors.email && (
              <span className="text-red-500">{errors.email.message}</span>
            )}
            <label
              htmlFor="email"
              className="text-2xl text-secondary font-bold"
            >
              Email
            </label>
          </div>
          <Controller
            name="email"
            control={control}
            render={({ field }) => (
              <InputCorteJa
                name={field.name}
                id={field.name}
                value={field.value}
                ref={field.ref}
                onChange={field.onChange}
                onBlur={field.onBlur}
              ></InputCorteJa>
            )}
          ></Controller>
        </div>
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-col">
            {errorCpf?.isError && (
              <span className="text-red-500">{errorCpf.messageError}</span>
            )}
            {errors.cpf && (
              <span className="text-red-500">{errors.cpf.message}</span>
            )}
            <label
              htmlFor="email"
              className="text-2xl text-secondary font-bold"
            >
              CPF
            </label>
          </div>
          <Controller
            name="cpf"
            control={control}
            render={({ field }) => (
              <Input
                name={field.name}
                id={field.name}
                value={field.value}
                ref={field.ref}
                onChange={async (e: ChangeEvent<HTMLInputElement>) => {
                  field.onChange(e.target.value);

                  if (e.target.value.length === 14) {
                    await verifyCpf(e.target.value);
                  }
                }}
                onBlur={field.onBlur}
                className="h-10 bg-surface rounded-md border border-black p-2"
                mask="cpf"
              ></Input>
            )}
          ></Controller>
        </div>
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-col">
            {errors.password && (
              <span className="text-red-500">{errors.password.message}</span>
            )}
            <label
              htmlFor="password"
              className="text-2xl text-secondary font-bold"
            >
              Senha
            </label>
          </div>
          <ButtonGroup className="w-full">
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <InputCorteJa
                  name={field.name}
                  id={field.name}
                  value={field.value}
                  ref={field.ref}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  type={showPassword ? "text" : "password"}
                ></InputCorteJa>
              )}
            ></Controller>
            <Button
              className="bg-surface shadow-md h-10"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <IoEyeOff /> : <IoEye />}
            </Button>
          </ButtonGroup>
        </div>
        <div className="flex flex-col gap-2 w-[70%]">
          <div className="flex flex-col">
            {errors.confirmPassword && (
              <span className="text-red-500">
                {errors.confirmPassword.message}
              </span>
            )}
            <label
              htmlFor="confirm-password"
              className="text-2xl text-secondary font-bold"
            >
              Confirmar Senha
            </label>
          </div>
          <ButtonGroup className="w-full">
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <InputCorteJa
                  name={field.name}
                  id={field.name}
                  value={field.value}
                  ref={field.ref}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  type={showConfirmPassword ? "text" : "password"}
                ></InputCorteJa>
              )}
            ></Controller>
            <Button
              className="bg-surface shadow-md h-10"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <IoEyeOff /> : <IoEye />}
            </Button>
          </ButtonGroup>
        </div>

        <div className="flex flex-col justify-center items-center gap-2 w-full mt-4">
          <p className="text-2xl text-secondary font-bold">
            Qual será o tipo da sua conta?
          </p>

          <ButtonGroup className="flex flex-row justify-center items-center">
            <Button
              onClick={() => setRole("user")}
              className={`${role === "barber" ? "bg-surface text-black hover:bg-hover-secondary hover:text-surface" : "bg-secondary text-surface"} p-4 font-bold cursor-pointer`}
            >
              Usuário
            </Button>

            <Button
              onClick={() => setRole("barber")}
              className={`${role === "user" ? "bg-surface text-black hover:bg-hover-secondary hover:text-surface" : "bg-secondary text-surface"} p-4 font-bold cursor-pointer`}
            >
              Barbeiro
            </Button>
          </ButtonGroup>
        </div>
        <button
          disabled={isSend ? true : false}
          className="p-2 bg-secondary text-surface font-bold text-3xl rounded-md hover:bg-hover-secondary cursor-pointer w-[70%] mt-3"
        >
          {isSending ? (
            <p className={`flex flex-row justify-center items-center gap-2`}>
              <Spinner className="w-8 h-8"></Spinner>
              Cadastrando
            </p>
          ) : (
            <p>Cadastrar</p>
          )}
        </button>
      </form>

      <p className="text-zinc-400 mt-2">
        Já tem uma conta?{" "}
        <Link className="text-secondary font-bold" href="/login">
          Faça Login
        </Link>
      </p>
    </div>
  );
}
