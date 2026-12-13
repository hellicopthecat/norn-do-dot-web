import {cookies} from "next/headers";
import {NextResponse} from "next/server";

export async function POST(req: Request, res: Response) {
  const cookie = await cookies();

  const at = cookie.get("access_token");
  const a = await req.json();
  // const b = await req.formData();
  console.log(a);
  console.log(at?.value);
  // console.log(b);

  const bb = await fetch(`http://localhost:8080/routine`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${at?.value}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(a),
  });

  const cc = await bb.json();
  console.log("cc", cc);
  return NextResponse.json({hello: "hi"});
}
