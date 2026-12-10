import {ReactNode} from "react";

interface IInputWrapperProps {
  children: ReactNode;
  className?: string;
}
export default function InputWrapper({
  children,
  className,
}: IInputWrapperProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>{children}</div>
  );
}
