import {cookies} from "next/headers";

export async function POST(req: Request) {
  const cookie = await cookies();

  const at = cookie.get("access_token");
  const csrf = cookie.get("_csrf");
  const reqJson = await req.json();

  const result = await fetch("http://localhost:8080/routineDetail", {
    method: "POST",
    headers: {
      authorization: `Bearer ${at?.value}`,
      "Content-Type": "application/json",
      Cookie: `_csrf=${csrf?.value}`,
      "X-CSRF-Token": `${csrf?.value}`,
    },
    body: JSON.stringify(reqJson),
  });
  const data = await result.json();
  console.log(data);
}
