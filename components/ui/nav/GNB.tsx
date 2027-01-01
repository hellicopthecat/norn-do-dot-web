"use client";
import {
  IconCalendar,
  IconLayoutDashboard,
  IconListSearch,
  IconSquareRoundedPlus,
  IconUser,
} from "@tabler/icons-react";
import AppBarLink from "../appbar/AppBarLink";
import {usePathname} from "next/navigation";
import {useState} from "react";
import HelpBadge from "../badge/HelpBadge";
import MiddleDrawer from "../drawer/MiddleDrawer";
import AddRoutineForm from "@/components/form/routine/AddRoutineForm";
import {useGnbStates} from "@/stores/nav/gnbStates";

export default function GNB() {
  const path = usePathname();
  const {isOpen, toggleOpen} = useGnbStates();

  if (path !== "/") {
    return null;
  }

  return (
    <>
      <nav className="sticky bottom-5 w-full z-10 px-4 mt-auto">
        <ul className="bg-black grid  grid-cols-5 rounded-full divide-x-2 divide-solid *:flex *:justify-center *:p-2">
          <AppBarLink
            href="/"
            icon={<IconListSearch />}
            badgeTxt="루틴리스트"
          />
          <AppBarLink href="/" icon={<IconCalendar />} badgeTxt="달력" />
          <li>
            <button
              onClick={() => toggleOpen(true)}
              className="group flex-center bg-black w-full h-full"
            >
              <div className="bg-black min-w-full z-9 flex-center py-1">
                <IconSquareRoundedPlus />
              </div>
              <HelpBadge value={"루틴추가"} />
            </button>
          </li>
          <AppBarLink
            href="/"
            icon={<IconLayoutDashboard />}
            badgeTxt="포모도로"
          />
          <AppBarLink href="/" icon={<IconUser />} badgeTxt="유저" />
        </ul>
      </nav>
      <MiddleDrawer toggle={isOpen} setToggle={toggleOpen}>
        <AddRoutineForm closeModal={toggleOpen} />
      </MiddleDrawer>
    </>
  );
}
