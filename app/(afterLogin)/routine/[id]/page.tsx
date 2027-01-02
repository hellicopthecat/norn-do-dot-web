import AddRoutineDetailLayout from "@/components/(afterLogin)/mainpage/routineDetail/AddRoutineDetailLayout";

export default async function RoutineDetailPage({
  params,
}: {
  params: Promise<{id: string}>;
}) {
  const {id} = await params;

  return (
    <>
      <div className="relative">hello</div>
      <AddRoutineDetailLayout routineId={id} />
    </>
  );
}
