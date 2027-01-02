import {ReactNode} from "react";

interface IInputWrapperProps {
  children: ReactNode;
  className?: string;
  aligns?: string;
}
export default function InputWrapper({
  children,
  className,
  aligns = "items-center",
}: IInputWrapperProps) {
  return <div className={`flex ${aligns} gap-2 ${className}`}>{children}</div>;
}
