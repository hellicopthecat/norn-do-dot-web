import {SelectHTMLAttributes} from "react";

interface IOneDepthSelects extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  name: string;
}

export default function OneDepthSelect({id, name, ...args}: IOneDepthSelects) {
  return (
    <select
      id={id}
      name={name}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full`}
      {...args}
    >
      <option value="">카테고리를 선택해주세요.</option>
      <option value="ALL">전체</option>
      <option value="NORMAL">일반</option>
      <option value="DAILY">데일리</option>
      <option value="BUSINESS">업무</option>
      <option value="WORKOUT">운동</option>
      <option value="FOOD">식단</option>
      <option value="TRAVEL">여행</option>
    </select>
  );
}
