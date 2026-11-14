import {ChangeEventHandler} from "react";

interface ITxtInput {
  id: string;
  value: string;
  placeholder: string;
  type?: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export default function TxtInput({
  id,
  value,
  placeholder,
  type = "text",
  onChange,
  ...args
}: ITxtInput) {
  return (
    <input
      id={id}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full`}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      {...args}
    />
  );
}
