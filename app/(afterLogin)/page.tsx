import HomePage from "@/components/(afterLogin)/HomePage";
import {IResType} from "@/types/resType";
import {IGetMyRoutinesType} from "@/types/routine/IGetMyRoutines";
import {cookies} from "next/headers";

async function getMyRoutines() {
  const cookie = await cookies();
  const at = cookie.get("access_token")?.value;
  const result = await fetch("http://localhost:8080/routine", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      authorization: `Bearer ${at}`,
    },
  });

  const data: IResType<IGetMyRoutinesType[]> = await result.json();
  if (!result.ok) {
    if (result.status === 401) {
      return; // 로그아웃
    }
    console.log(data);
    return data;
  }
  console.log(data);
  return data;
}

export default async function Home() {
  const data = await getMyRoutines();
  return (
    <div className="">
      {data?.data?.map((r) => (
        <li key={r.id}>
          <p>{r.routine_title}</p>
          <p>{r.routine_desc}</p>
          <p>{r.category}</p>
        </li>
      ))}
      <HomePage />
    </div>
  );
}
