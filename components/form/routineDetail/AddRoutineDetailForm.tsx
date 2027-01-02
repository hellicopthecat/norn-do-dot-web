"use client";

import InputWrapper from "@/components/ui/container/InputWrapper";
import TextArea from "@/components/ui/inputs/TextArea";
import TxtInput from "@/components/ui/inputs/TxtInput";
import Label from "@/components/ui/label/Label";
import {IAddRoutineDetailForm} from "@/types/routineDetail/ICreateRoutineDetailForm";
import {useActionState, useState} from "react";
import SubmitBtn from "../SubmitBtn";

interface IAddRoutineDetailFormProps {
  routineid: string;
  isOpen: boolean;
  closeModal: () => void;
}

export default function AddRoutineDetailForm({
  routineid,
  isOpen,
  closeModal,
}: IAddRoutineDetailFormProps) {
  const submitAddRoutineDetail = async (
    prevState: unknown,
    formData: FormData,
  ) => {
    const pesa = new Date(
      `${formData.get("pre_event_start_at")}`,
    ).toISOString();
    const peea = new Date(`${formData.get("pre_event_end_at")}`).toISOString();
    const sa = new Date(`${formData.get("start_at")}`).toISOString();
    const ea = new Date(`${formData.get("end_at")}`).toISOString();

    const routineDetail: IAddRoutineDetailForm = {
      priority_two_depth: Number(formData.get("priority_two_depth")),
      pre_event_start_at: pesa,
      pre_event_end_at: peea,
      start_at: sa,
      end_at: ea,
      detail_desc: formData.get("detail_desc") + "",
      tag: formData.get("tag") + "",
      routine_id: routineid,
    };
    const result = await fetch("/api/routineDetail/addRoutineDetail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(routineDetail),
    });
  };

  const [error, action, isPending] = useActionState(
    submitAddRoutineDetail,
    null,
  );
  return (
    <form action={action} className="w-full">
      <fieldset className="flex flex-col gap-2">
        <legend>Add Routine Detail</legend>
        <div className="flex gap-2">
          <InputWrapper>
            <Label idFor="priority_two_depth" value="순번" />
            <TxtInput
              id="priority_two_depth"
              name="priority_two_depth"
              type="number"
              defaultValue={99}
              placeholder="순번을 작성하세요."
            />
          </InputWrapper>
          <InputWrapper>
            <Label idFor="tag" value="태그" />
            <TxtInput id="tag" name="tag" placeholder="태그를 작성하세요." />
          </InputWrapper>
        </div>
        {/* 예상시간 */}
        <div className="flex flex-col gap-2">
          <InputWrapper>
            <Label idFor="pre_event_start_at" value="예상시작시간" required />
            <TxtInput
              id="pre_event_start_at"
              name="pre_event_start_at"
              type="datetime-local"
              required
            />
          </InputWrapper>
          <InputWrapper>
            <Label idFor="pre_event_end_at" value="예상끝맺음시간" required />
            <TxtInput
              id="pre_event_end_at"
              name="pre_event_end_at"
              type="datetime-local"
            />
          </InputWrapper>
        </div>
        {/* 실제시간 */}
        <div className="flex flex-col gap-2">
          <InputWrapper>
            <Label idFor="start_at" value="실제시작시간" />
            <TxtInput id="start_at" name="start_at" type="datetime-local" />
          </InputWrapper>
          <InputWrapper>
            <Label idFor="end_at" value="실제끝맺음시간" />
            <TxtInput id="end_at" name="end_at" type="datetime-local" />
          </InputWrapper>
        </div>
        <InputWrapper className="flex-col" aligns="items-baseline">
          <Label idFor="detail_desc" value="설명" />
          <TextArea
            id="detail_desc"
            name="detail_desc"
            className={isOpen ? "h-72" : ""}
            placeholder="상세 루틴 설명을 작성하세요."
          />
        </InputWrapper>
        <SubmitBtn cancel={closeModal} />
      </fieldset>
    </form>
  );
}
