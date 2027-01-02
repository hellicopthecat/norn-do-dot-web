"use client";
import InputWrapper from "@/components/ui/container/InputWrapper";
import TxtInput from "@/components/ui/inputs/TxtInput";
import Label from "@/components/ui/label/Label";
import {Category, ICreateRoutineForm} from "@/types/routine/ICreateRoutineForm";
import {useActionState} from "react";
import SubmitBtn from "../SubmitBtn";
import TextArea from "@/components/ui/inputs/TextArea";
import OneDepthSelect from "@/components/ui/inputs/OneDepthSelects";

interface IAddRoutineFormProps {
  closeModal: (bool: boolean) => void;
}

export default function AddRoutineForm({closeModal}: IAddRoutineFormProps) {
  const submitAddRoutine = async (prevState: unknown, formData: FormData) => {
    const routine: ICreateRoutineForm = {
      routine_title: formData.get("routine_title") + "",
      routine_desc: formData.get("routine_desc") + "",
      priority_one_depth: Number(formData.get("priority_one_depth")),
      category: formData.get("category") as Category,
    };
    const result = await fetch("/api/routine/addRoutine", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(routine),
    });
    const a = await result.json();
    console.log(a);
    closeModal(false);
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
            placeholder="루틴 제목을 입력하세요."
          />
        </InputWrapper>
        <div className="flex gap-5">
          <InputWrapper className="flex-1">
            <Label idFor="priority_one_depth" value="순서" />
            <TxtInput
              id="priority_one_depth"
              name="priority_one_depth"
              type="number"
              placeholder="순번을 작성하세요."
            />
          </InputWrapper>
          <InputWrapper className="flex-2">
            <Label idFor="category" value="카테고리" />
            <OneDepthSelect id="category" name="category" />
          </InputWrapper>
        </div>
        <InputWrapper>
          <Label idFor="routine_desc" value="설명" />
          <TextArea
            id="routine_desc"
            name="routine_desc"
            placeholder="루틴 설명을 입력하세요."
          />
        </InputWrapper>
        <SubmitBtn cancel={() => closeModal(false)} />
      </fieldset>
    </form>
  );
}
