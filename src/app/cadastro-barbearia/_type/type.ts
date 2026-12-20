export default interface CepType {
  bairro: string;
  cep: string;
  complemento: string;
  ddd: string;
  estado: string;
  gia: string;
  ibge: string;
  localidade: string;
  logradouro: string;
  regiao: string;
  uf: string;
  unidade: string;
  erro: boolean;
}

export interface SocioType {
  cpf_cnpj_socio: string;
  nome: string;
  tipo: "Pessoa Física" | "Pessoa Jurídica" | "Estrangeiro" | (string & {});
  data_entrada: string;
  cpf_representante_legal: string | null;
  nome_representante: string | null;
  faixa_etaria: string | null;
  atualizado_em: string;
  pais_id: string | null;
}
