import {IconCheck, IconX} from "@tabler/icons-react";

interface ISubmitBtnProps {
  cancel: () => void;
}
export default function SubmitBtn({cancel}: ISubmitBtnProps) {
  return (
    <div className="flex gap-2">
      <button
        type="submit"
        className="bg-slate-800 p-1 rounded-xl cursor-pointer"
      >
        <IconCheck />
      </button>
      <button
        type="button"
        className="bg-slate-800 p-1 rounded-xl cursor-pointer"
        onClick={cancel}
      >
        <IconX />
      </button>
    </div>
  );
}
