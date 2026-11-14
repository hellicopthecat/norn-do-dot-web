import {ReactNode} from "react";

export default function MainWrapper({children}: {children: ReactNode}) {
  return <main className="w-full min-h-dvh flex flex-col">{children}</main>;
}
