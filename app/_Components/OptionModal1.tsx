"use client";

import { useState } from "react";
import ChildOption1 from "./ChildOption1";
import ChildOption2 from "./ChildOption2";
import { UseFormRegister, UseFormSetValue } from "react-hook-form";

export default function OptionModal1({
  isOpen,
  onClose,
  register,
  setValue,
}: {
  isOpen: boolean;
  onClose: () => void;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
}) {
  const [openChildOption1, setOpenChildOption1] = useState(false);
  const [openChildOption2, setOpenChildOption2] = useState(false);

  const handlePick = ({
    text,
    permission,
  }: {
    text?: string;
    permission: boolean;
  }) => {
    setValue("opt1", text, {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });
    if (permission) {
      onClose();
      setOpenChildOption1(false);
      setOpenChildOption2(false);
    }
  };
  return (
    <>
      {isOpen && (
        <div className="absolute top-0 left-0 flex flex-col gap-2 bg-red-500 z-10 p-2 items-center justify-center">
          <input
            type="hidden"
            {...register("opt1", { required: "انتخاب گزینه اجباری است" })}
          />
          OptionModal1
          <ChildOption1
            isOpen={openChildOption1}
            onClose={() => setOpenChildOption1(false)}
            val={handlePick}
          />
          <ChildOption2
            isOpen={openChildOption2}
            onClose={() => setOpenChildOption2(false)}
            val={handlePick}
          />
          <button
            onClick={() => setOpenChildOption1(true)}
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
          >
            Opt 1
          </button>
          <button
            onClick={() => setOpenChildOption2(true)}
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
          >
            Opt 2
          </button>
          <button
            onClick={onClose}
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
          >
            back
          </button>
        </div>
      )}
    </>
  );
}
