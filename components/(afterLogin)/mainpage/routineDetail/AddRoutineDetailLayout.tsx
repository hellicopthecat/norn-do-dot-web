"use client";
import FloatBtn from "@/components/ui/buttons/FloatBtn";
import MiddleDrawer from "@/components/ui/drawer/MiddleDrawer";
import {IconPlus} from "@tabler/icons-react";
import {useState} from "react";

export default function AddRoutineDetailLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const openAddRoutineForm = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <FloatBtn
        x="right-10"
        y="bottom-10"
        bgColor="bg-blue-400"
        fn={openAddRoutineForm}
      >
        <IconPlus size={25} color="white" />
      </FloatBtn>
      <MiddleDrawer toggle={isOpen} setToggle={openAddRoutineForm}>
        <div>hello</div>
      </MiddleDrawer>
    </>
  );
}
