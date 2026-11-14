import {Dispatch, ReactNode, SetStateAction} from "react";

interface IMiddleDrawerProps {
  toggle: boolean;
  setToggle: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}
export default function MiddleDrawer({
  toggle,
  setToggle,
  children,
}: IMiddleDrawerProps) {
  return (
    <section
      className={`absolute bottom-0 w-full bg-white rounded-t-2xl z-20 p-5 pt-2 transition-transform ease-in-out duration-200 ${toggle ? "translate-y-0" : "translate-y-100"} flex flex-col items-center`}
    >
      <button
        onClick={() => setToggle(false)}
        className="w-50 h-2 bg-slate-500 rounded-full cursor-pointer mb-5"
      ></button>
      {children}
    </section>
  );
}
