"use client";
import InputWrapper from "@/components/ui/container/InputWrapper";
import TxtInput from "@/components/ui/inputs/TxtInput";
import Label from "@/components/ui/label/Label";
import {ICreateRoutineForm} from "@/types/routine/ICreateRoutineForm";
import {ChangeEvent, useState} from "react";

export default function AddRoutineForm() {
  const [init_routine, setInitRoutine] = useState<ICreateRoutineForm>({
    routine_title: "",
    routine_desc: "",
    priority_one_depth: 99,
    category: "ALL",
  });

  const setInputValue = (
    key: keyof ICreateRoutineForm,
    value: string | number,
  ) => {
    setInitRoutine((prev) => ({...prev, [key]: value}));
  };

  return (
    <form action="" className="w-full">
      <fieldset className="w-full flex flex-col gap-5">
        <legend>ADD ROUTINE</legend>
        <InputWrapper>
          <Label idFor="routine_title" value="Title" />
          <TxtInput
            id="routine_title"
            value={init_routine.routine_title}
            placeholder="루틴 제목을 입력하세요."
            onChange={(e) => setInputValue("routine_title", e.target.value)}
          />
        </InputWrapper>
        <InputWrapper>
          <Label idFor="priority_one_depth" value="순서" />
          <TxtInput
            id="priority_one_depth"
            value={init_routine.priority_one_depth + ""}
            type="number"
            placeholder="순번을 작성하세요."
            onChange={(e) =>
              setInputValue("priority_one_depth", Number(e.target.value))
            }
          />
        </InputWrapper>
        <InputWrapper>
          <Label idFor="routine_title" value="Title" />
          <TxtInput
            id="routine_title"
            value={init_routine.routine_title}
            placeholder="루틴 제목을 입력하세요."
            onChange={(e) => setInputValue("routine_title", e.target.value)}
          />
        </InputWrapper>
        <InputWrapper>
          <Label idFor="routine_title" value="Title" />
          <TxtInput
            id="routine_title"
            value={init_routine.routine_title}
            placeholder="루틴 제목을 입력하세요."
            onChange={(e) => setInputValue("routine_title", e.target.value)}
          />
        </InputWrapper>
        <div>
          <button>저장</button>
          <button>취소</button>
        </div>
      </fieldset>
    </form>
  );
}
