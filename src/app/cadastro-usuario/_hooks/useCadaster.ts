import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Controller } from "react-hook-form";
import { createUser } from "@/lib/supabase/user";
import useCadasterContext from "./useCadasterContext";
import { useState } from "react";

const schemaCadasterUser = yup.object({
  fullName: yup.string().required("*Este campo é obrigatório"),
  email: yup
    .string()
    .email("*Preencha o Email corretamente")
    .required("*Este campo é obrigatório"),
  cpf: yup
    .string()
    .required("*Este campo é obrigatório")
    .min(14, "*O CPF tem que conter 14 caracteres")
    .max(14, "*O CPF tem que conter 14 caracteres"),
  password: yup
    .string()
    .required("*Este campo é obrigatório")
    .min(6, "*A senha tem que conter, no mínimo, 6 caracteres"),
  confirmPassword: yup
    .string()
    .required("*Este campo é obrigatório")
    .oneOf([yup.ref("password")], "*As senhas não coincidem"),
});

export type typeData = yup.InferType<typeof schemaCadasterUser>;

export function useCadaster() {
  const {
    formState: { errors },
    handleSubmit,
    control,
  } = useForm({
    resolver: yupResolver(schemaCadasterUser),
    defaultValues: {
      fullName: "",
      email: "",
      cpf: "",
      password: "",
      confirmPassword: "",
    },
  });

  const { setShowCardConfirmation } = useCadasterContext();
  const [isSending, setIsSending] = useState(false);
  const [isSend, setIsSend] = useState(false);
  const [role, setRole] = useState<"user" | "barber">("user");
  const [error, setError] = useState<{ messageError: string }>({
    messageError: "",
  });
  const [errorCpf, setErrorCpf] = useState<{
    isError: boolean;
    messageError: string;
  }>();

  const verifyCpf = async (cpf: string) => {
    try {
      const response = await fetch(
        `https://www.cpf.dev.br/api/v1/cpf/validar/${cpf}`,
      );

      if (!response.ok) {
        throw new Error();
      }

      const data = await response.json();

      if (!data.valido) {
        setErrorCpf({
          isError: true,
          messageError: "CPF inválido.",
        });
        return false;
      } else {
        setErrorCpf({
          isError: false,
          messageError: "",
        });
        return true;
      }
    } catch {
      setErrorCpf({
        isError: true,
        messageError: "Erro ao consultar o CPF. Tente novamente.",
      });

      return false;
    }
  };

  const onSubmit = async (dataCadaster: typeData) => {
    const isVerifyCpf = await verifyCpf(dataCadaster.cpf);

    if (!isVerifyCpf) {
      setErrorCpf({
        isError: true,
        messageError: "CPF inválido.",
      });
      return;
    }

    setIsSend(true);
    setIsSending(true);

    const error = await createUser(dataCadaster, role);

    if (error) {
      if (error.message === "Password should be at least 6 characters.") {
        setError({
          messageError: "A senha tem que conter, no mínimo, 6 caracteres",
        });

        setIsSend(false);
        setIsSending(false);

        return;
      }

      if (error.message === "Failed to fetch") {
        setError({
          messageError: "Sem conexão com a Internet",
        });

        setIsSend(false);
        setIsSending(false);

        return;
      }

      setError({ messageError: "Ocorreu um erro, tente novamente" });
      setIsSending(false);
      return;
    }

    setShowCardConfirmation(true);
  };

  return {
    Controller,
    handleSubmit,
    errors,
    control,
    onSubmit,
    isSending,
    isSend,
    role,
    setRole,
    error,
    verifyCpf,
    errorCpf,
  };
}
