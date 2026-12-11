import {ChangeEventHandler} from "react";

interface IOneDepthSelects {
  id: string;
  onChnage: ChangeEventHandler<HTMLSelectElement>;
}

export default function OneDepthSelect({id, onChnage}: IOneDepthSelects) {
  return (
    <select
      id={id}
      name={id}
      className={`border border-slate-300 px-2 py-1 rounded-lg w-full`}
      onChange={onChnage}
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
