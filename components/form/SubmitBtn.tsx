import {IconCheck, IconX} from "@tabler/icons-react";

interface ISubmitBtnProps {
  save: () => void;
  cancel: () => void;
}
export default function SubmitBtn({save, cancel}: ISubmitBtnProps) {
  return (
    <div className="flex gap-2">
      <button
        type="submit"
        className="bg-slate-800 p-1 rounded-xl cursor-pointer"
        onClick={save}
      >
        <IconCheck />
      </button>
      <button
        type="button"
        className="bg-slate-800 p-1 rounded-xl"
        onClick={cancel}
      >
        <IconX />
      </button>
    </div>
  );
}
