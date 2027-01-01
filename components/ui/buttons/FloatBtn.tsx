import {ReactNode} from "react";

interface IFloatBtnProps {
  x: string;
  y: string;
  bgColor: string;
  fn: () => void;
  children: ReactNode;
}
export default function FloatBtn({
  x,
  y,
  bgColor,
  fn,
  children,
}: IFloatBtnProps) {
  return (
    <button
      onClick={fn}
      className={`absolute ${x} ${y} ${bgColor} rounded-full size-10 truncate flex-center cursor-pointer`}
    >
      {children}
    </button>
  );
}
