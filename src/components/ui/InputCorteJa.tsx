import { ChangeEvent } from "react";
import type { RefCallBack } from "react-hook-form";

interface InputType {
  id: string;
  name: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  ref: RefCallBack;
  value: string | number;
  type?: "text" | "password";
}

export default function InputCorteJa({
  id,
  name,
  onChange,
  onBlur,
  ref,
  value,
  type,
}: InputType) {
  return (
    <input
      type={type}
      className="h-10 bg-surface rounded-md border border-black p-2"
      id={id}
      name={name}
      onChange={onChange}
      onBlur={onBlur}
      ref={ref}
      value={value}
    />
  );
}
