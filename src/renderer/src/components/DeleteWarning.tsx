import { useModalStore } from "@/store";
import { faker } from "@faker-js/faker";
import clsx from "clsx";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const DeleteWarning = ({ args }) => {
  const [value, setValue] = useState("");
  const [word, setword] = useState("");

  useEffect(() => {
    setword(faker.word.sample(7));
  }, []);

  const handleAction = () => {
    if (value !== word) return;
    args.handlerFun(args.dataToDel);
    useModalStore.getState().closeModal();
  };

  return (
    <div className={`mx-auto flex w-[400px] flex-col items-center pt-4 pb-4`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-red-50`}>
        <Trash2 className={`text-red-600`}></Trash2>
      </div>
      <h2 className={`mt-2 text-lg font-medium`}>Delete {args.title}?</h2>
      <p className={`mt-2 w-[80%] text-center`}>
        To confirm {args.title} deletion, type <span className={`text-blue-600`}>'{word}'</span> in
        the box below
      </p>
      <input
        className={clsx(`mt-4 h-8 w-[80%] rounded border px-2 outline-none`, {
          "focus:border-red-300 focus:bg-red-50/30": value !== word,
          "focus:border-blue-300 focus:bg-blue-50/30": value === word
        })}
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        type="text"
        placeholder="confirmation text"
      />
      <button
        className={`mt-4 h-8 w-[100px] rounded border border-blue-400 text-blue-600 outline-none`}
        onClick={handleAction}
      >
        Ok
      </button>
    </div>
  );
};

export default DeleteWarning;
