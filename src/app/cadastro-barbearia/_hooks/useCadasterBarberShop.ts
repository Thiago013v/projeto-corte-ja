import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller } from "react-hook-form";
import CepType from "../_type/type";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cadasterBarberShop } from "@/lib/supabase/barberShop";
import { createClient } from "@/lib/supabase/client";
import useToastCorteJaContext from "@/app/_hooks/useToastCorteJaContext";

const cadasterBarberShopSchema = yup.object({
  barberShopName: yup.string().required("*Este campo é obrigatório"),
  cnpj: yup
    .string()
    .required("*Este campo é obrigatório")
    .min(18, "*O CNPJ deve conter 14 caracteres")
    .max(18, "O CNPJ deve conter 14 caracteres"),
  cep: yup
    .string()
    .required("*Este campo é obrigatório")
    .min(9, "*O CEP deve conter 8 dígitos")
    .max(9, "*O CEP deve conter 8 dígitos"),
  state: yup.string().required("*Este campo é obrigatório"),
  city: yup.string().required("*Este campo é obrigatório"),
  address: yup.string().required("*Este campo é obrigatório"),
  numberAddress: yup.string().required("*Este campo é obrigatório"),
});

export type cadasterBarberShopType = yup.InferType<
  typeof cadasterBarberShopSchema
>;

export default function useCadasterBarberShop() {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValues,
  } = useForm({
    defaultValues: {
      barberShopName: "",
      cnpj: "",
      cep: "",
      state: "",
      city: "",
      address: "",
      numberAddress: "",
    },
    resolver: yupResolver(cadasterBarberShopSchema),
  });

  const [error, setError] = useState<{ messageError: string }>({
    messageError: "",
  });
  const [isSending, setIsSending] = useState(false);

  const router = useRouter();

  const { setMessage, setIsSucess, setShowToastCorteJa } =
    useToastCorteJaContext();

  const getCep = async (userCep: string) => {
    if (userCep.length === 9) {
      const response = await fetch(
        `https://viacep.com.br/ws/${userCep.replace("-", "")}/json/`,
      );
      const data: CepType = await response.json();

      setValues({
        state: data.uf,
        city: data.localidade,
        address: data.logradouro,
      });

      return;
    }
  };

  const onSubmit = async (dataCadaster: cadasterBarberShopType) => {
    const supabase = createClient();

    setIsSending(true);
    const cadasterBarberShopInfo = await cadasterBarberShop(dataCadaster);

    if (cadasterBarberShopInfo.error) {
      setError({ messageError: "Não foi possível cadastrar a barbearia." });
      setIsSending(false);

      return;
    }

    const { data } = await supabase
      .from("barber_shop")
      .select("barber_shop_id")
      .eq("barber_id", cadasterBarberShopInfo.barberId);

    if (data && data.length > 0) {
      setShowToastCorteJa(true);
      setIsSucess(true);
      setMessage("Sua barbearia foi cadastrada com sucesso.");

      setIsSending(false);
      router.push(`/catalogo/${data[0].barber_shop_id}`);
    } else {
      setError({ messageError: "Não foi possível cadastrar a barbearia." });
      setIsSending(false);

      return;
    }
  };

  return {
    control,
    handleSubmit,
    errors,
    Controller,
    getCep,
    isSending,
    error,
    onSubmit,
  };
}
