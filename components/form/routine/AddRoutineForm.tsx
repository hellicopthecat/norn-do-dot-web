"use client";
import InputWrapper from "@/components/ui/container/InputWrapper";
import TxtInput from "@/components/ui/inputs/TxtInput";
import Label from "@/components/ui/label/Label";
import {ICreateRoutineForm} from "@/types/routine/ICreateRoutineForm";
import {Dispatch, SetStateAction, useActionState, useState} from "react";
import SubmitBtn from "../SubmitBtn";
import TextArea from "@/components/ui/inputs/TextArea";

interface IAddRoutineFormProps {
  closeModal: Dispatch<SetStateAction<boolean>>;
}

export default function AddRoutineForm({closeModal}: IAddRoutineFormProps) {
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

  const submitAddRoutine = async () => {
    const result = await fetch("/api/routine/addRoutine", {
      headers: {
        "Contents-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(init_routine),
    });
    const a = await result.json();
    console.log(a);
  };

  const [error, action, isPending] = useActionState(submitAddRoutine, null);
  return (
    <form action={action} className="w-full">
      <fieldset className="w-full flex flex-col gap-5">
        <legend>ADD ROUTINE</legend>
        <InputWrapper>
          <Label idFor="routine_title" value="Title" />
          <TxtInput
            id="routine_title"
            name="routine_title"
            value={init_routine.routine_title}
            placeholder="루틴 제목을 입력하세요."
            onChange={(e) => setInputValue("routine_title", e.target.value)}
          />
        </InputWrapper>
        <div className="flex gap-5">
          <InputWrapper className="flex-1">
            <Label idFor="priority_one_depth" value="순서" />
            <TxtInput
              id="priority_one_depth"
              name="priority_one_depth"
              value={init_routine.priority_one_depth + ""}
              type="number"
              placeholder="순번을 작성하세요."
              onChange={(e) =>
                setInputValue("priority_one_depth", Number(e.target.value))
              }
            />
          </InputWrapper>
          <InputWrapper className="flex-2">
            <Label idFor="routine_title" value="Title" />
            <TxtInput
              id="routine_title"
              name="routine_title"
              value={init_routine.routine_title}
              placeholder="루틴 제목을 입력하세요."
              onChange={(e) => setInputValue("routine_title", e.target.value)}
            />
          </InputWrapper>
        </div>
        <InputWrapper>
          <Label idFor="routine_desc" value="설명" />
          <TextArea
            id="routine_desc"
            name="routine_desc"
            value={init_routine.routine_desc}
            placeholder="루틴 설명을 입력하세요."
            onChange={(e) => setInputValue("routine_desc", e.target.value)}
          />
        </InputWrapper>
        <SubmitBtn save={action} cancel={() => closeModal(false)} />
      </fieldset>
    </form>
  );
}
