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
import { verifyIsValidCnpj } from "@/lib/supabase/barberShop";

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

interface getCepType {
  isErrorCep: boolean;
  messageError: string;
}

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
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isErrorCep, setIsErrorCep] = useState<getCepType>();
  const [errorCnpj, setErrorCnpj] = useState<{
    isError: boolean;
    messageError: string;
  }>();
  const [isErrorBarberShopName, setIsErrorBarberShopName] =
    useState<boolean>(false);
  const [isErrorBarberShopCity, setIsErrorBarberShopCity] =
    useState<boolean>(false);
  const [isErrorBarberShopStreetAddress, setIsErrorBarberShopStreetAddress] =
    useState<boolean>(false);

  const router = useRouter();

  const { setMessage, setIsSucess, setShowToastCorteJa } =
    useToastCorteJaContext();

  const getCep = async (userCep: string) => {
    if (userCep.length === 9) {
      try {
        const response = await fetch(
          `https://viacep.com.br/ws/${userCep.replace("-", "")}/json/`,
        );

        if (!response.ok) {
          throw new Error();
        }

        const data: CepType = await response.json();

        if (data.erro) {
          setIsErrorCep({
            isErrorCep: true,
            messageError:
              "CEP não encontrado. Verifique os números e tente novamente.",
          });

          return;
        }

        setValues({
          state: data.uf,
          city: data.localidade,
          address: data.logradouro,
        });

        setIsErrorCep({ isErrorCep: false, messageError: "" });

        return;
      } catch {
        setIsErrorCep({
          isErrorCep: true,
          messageError:
            "Erro ao consultar o CEP. Tente novamente ou digite o endereço",
        });
      }
    }
  };

  const verifyCnpj = async (cnpj: string, userName: string, cpf: string) => {
    const objectVerifyCnpj = await verifyIsValidCnpj(cnpj, userName, cpf);

    console.log(userName, cpf, cnpj);

    setErrorCnpj(objectVerifyCnpj);
  };

  const onSubmit = async (dataCadaster: cadasterBarberShopType) => {
    if (errorCnpj?.isError) {
      return;
    }

    const supabase = createClient();

    setIsSending(true);
    const cadasterBarberShopInfo = await cadasterBarberShop(dataCadaster);

    if (cadasterBarberShopInfo) {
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
    } else {
      console.log("entramos aqui");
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
    isErrorCep,
    verifyCnpj,
    errorCnpj,
    isErrorBarberShopName,
    setIsErrorBarberShopName,
    isErrorBarberShopStreetAddress,
    setIsErrorBarberShopStreetAddress,
    isErrorBarberShopCity,
    setIsErrorBarberShopCity,
  };
}
