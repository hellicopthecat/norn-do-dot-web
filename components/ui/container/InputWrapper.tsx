import {ReactNode} from "react";

interface IInputWrapperProps {
  children: ReactNode;
}
export default function InputWrapper({children}: IInputWrapperProps) {
  return <div className="flex items-center gap-3">{children}</div>;
}
