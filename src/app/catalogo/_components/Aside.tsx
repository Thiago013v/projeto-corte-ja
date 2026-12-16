"use client";

import { Input } from "@/components/ui/input";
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
import { ChangeEvent } from "react";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Key } from "react";

export default function Aside({
  filterNameBarberShop,
  setFilterNameBarberShop,
  pathname,
  router,
  params,
  filterCityBarberShop,
  setFilterCityBarberShop,
}: {
  filterNameBarberShop: string;
  setFilterNameBarberShop: (newName: string) => void;
  pathname: string;
  router: AppRouterInstance;
  params: URLSearchParams;
  filterCityBarberShop: string;
  setFilterCityBarberShop: (city: string) => void;
}) {
  return (
    <aside className="flex flex-col gap-6 justify-center items-center col-start-1 col-end-2 row-start-1 row-end-2 max-lg:mt-10 max-lg:mb-10 max-sm:w-full max:md:w-[80%]">
      <h1 className="text-2xl md:text-3xl text-center text-secondary font-semibold">
        Busque a Barbearia desejada
      </h1>
      <div className="flex flex-col gap-6 bg-cards p-8 rounded-md shadow-2xl w-full lg:w-[384px] lg:h-96">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-secondary font-semibold text-2xl"
          >
            Nome
          </label>
          <Input
            placeholder="Digite o nome da barbearia"
            className="h-10 bg-surface"
            id="name"
            name="name"
            value={filterNameBarberShop}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setFilterNameBarberShop(e.target.value);

              if (e.target.value.length === 0) {
                params.delete("filterNameBarberShop");
                router.push(pathname + "?" + params.toString());
                return;
              }

              params.delete("from");
              params.delete("to");
              params.set("filterNameBarberShop", e.target.value);

              router.push(pathname + "?" + params.toString());
            }}
          ></Input>
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="state"
            className="text-secondary font-semibold text-2xl"
          >
            Estado
          </label>
          <Select
            placeholder="Selecione o estado"
            className="bg-surface"
            onChange={(value: Key | null) => {
              if (value) {
                params.delete("from");
                params.delete("to");
                params.set(
                  "filterStateBarberShop",
                  value.toString().toLowerCase(),
                );
                router.push(pathname + "?" + params.toString());

                return;
              }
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
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="city"
            className="text-secondary font-semibold text-2xl"
          >
            Cidade
          </label>
          <Input
            placeholder="Digite o nome da cidade"
            className="h-10 bg-surface"
            id="city"
            name="city"
            value={filterCityBarberShop}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setFilterCityBarberShop(e.target.value);

              if (e.target.value.length === 0) {
                params.delete("filterCityBarberShop");
                router.push(pathname + "?" + params.toString());
                return;
              }

              params.delete("from");
              params.delete("to");
              params.set("filterCityBarberShop", e.target.value);

              router.push(pathname + "?" + params.toString());
            }}
          ></Input>
        </div>
      </div>
    </aside>
  );
}
