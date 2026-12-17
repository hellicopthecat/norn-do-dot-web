"use client";

import {IResType} from "@/types/resType";
import {IGetMyRoutinesType} from "@/types/routine/IGetMyRoutines";
import RoutineCard from "./RoutineCard";

export default function RoutineList({
  data,
}: {
  data: IResType<IGetMyRoutinesType[]> | undefined;
}) {
  return (
    <ul className="flex flex-col gap-3 *:bg-white *:p-3 *:rounded-md *:text-black">
      {!data ? (
        <li>
          <p>데이터를 불러오는데 문제가 생겼습니다.</p>
        </li>
      ) : data.data ? (
        data.data.map((r) => <RoutineCard key={r.id} routine={r} />)
      ) : (
        <li>
          <p>루틴을 생성해보세요.</p>
        </li>
      )}
    </ul>
  );
}
