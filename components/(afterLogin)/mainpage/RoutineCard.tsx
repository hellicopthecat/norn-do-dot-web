import {IGetMyRoutinesType} from "@/types/routine/IGetMyRoutines";
import {IconDotsVertical, IconPencil, IconTrash} from "@tabler/icons-react";
import Link from "next/link";

export default function RoutineCard({routine}: {routine: IGetMyRoutinesType}) {
  return (
    <li key={routine.id} className="relative">
      <div className="absolute right-3 flex gap-2">
        <button className="bg-slate-300 rounded-full p-1 hover:ring-1 hover:ring-slate-800 cursor-pointer">
          <IconTrash size={16} />
        </button>
        <button className="bg-slate-300 rounded-full p-1 hover:ring-1 hover:ring-slate-800 cursor-pointer">
          <IconPencil size={16} />
        </button>
        <button className="bg-slate-300 rounded-full p-1 hover:ring-1 hover:ring-slate-800 cursor-pointer">
          <IconDotsVertical size={16} />
        </button>
      </div>
      <Link className="flex flex-col" href={`/routine/${routine.id}`}>
        <p>{routine.routine_title}</p>
        <small>{routine.created_by}</small>
        <small>{routine.updated_by}</small>
        <small>{routine.updated_at}</small>
        <p>{routine.routine_desc}</p>
        <p>{routine.category}</p>
      </Link>
    </li>
  );
}
