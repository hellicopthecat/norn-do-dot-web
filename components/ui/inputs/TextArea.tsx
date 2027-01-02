import {TextareaHTMLAttributes} from "react";

interface ITxtArea extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  name: string;
  className?: string;
}
export default function TextArea({id, name, className, ...args}: ITxtArea) {
  return (
    <textarea
      id={id}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full ${className}`}
      name={name}
      {...args}
    />
  );
}
