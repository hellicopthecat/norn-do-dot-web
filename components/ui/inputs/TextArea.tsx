import {ChangeEventHandler} from "react";

interface ITxtArea {
  id: string;
  name: string;
  value: string;
  placeholder: string;
  onChange: ChangeEventHandler<HTMLTextAreaElement>;
}
export default function TextArea({
  id,
  name,
  value,
  placeholder,
  onChange,
}: ITxtArea) {
  return (
    <textarea
      id={id}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full h-full`}
      name={name}
      placeholder={placeholder}
      onChange={onChange}
    >
      {value}
    </textarea>
  );
}
