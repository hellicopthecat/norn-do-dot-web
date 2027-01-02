import {InputHTMLAttributes} from "react";

interface ITxtInput extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  name: string;
}

export default function TxtInput({
  id,
  name,
  type = "text",
  ...args
}: ITxtInput) {
  return (
    <input
      id={id}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full`}
      type={type}
      name={name}
      {...args}
    />
  );
}
