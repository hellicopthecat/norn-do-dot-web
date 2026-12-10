import {NextResponse} from "next/server";

export async function POST(req: Request, res: Response) {
  const a = await req.json();
  // const b = await req.formData();
  console.log(a);
  // console.log(b);

  return NextResponse.json({hello: "hi"});
}
