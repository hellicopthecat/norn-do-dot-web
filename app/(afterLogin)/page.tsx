import HomePage from "@/components/(afterLogin)/HomePage";
import {cookies} from "next/headers";

export default async function Home() {
  const cookie = await cookies();
  const at = cookie.get("access_token");

  return (
    <div className="">
      <p>home</p>
      <p>home</p>
      <p>home</p>
      <p>home</p>
      <p>home</p>
      <p>home</p>
      <HomePage at={at?.value} />
    </div>
  );
}
