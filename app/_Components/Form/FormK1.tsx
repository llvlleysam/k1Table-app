"use client";
import { Controller, useForm } from "react-hook-form";
import VerbModal from "../VerbModal";
import { useState } from "react";
import OptionModal1 from "../OptionModal1";
import { useRouter } from "next/navigation";

export default function FormK1() {
  const [openVerb, setOpenVerb] = useState(false);
  const [openOption1, setOpenOption1] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    control,
  } = useForm({
    mode: "onChange",
    reValidateMode: "onChange",
    shouldUnregister: false,
    defaultValues: { verb: "", opt1: "" },
  });

  const opt1 = watch("opt1");
  const verbValue = watch("verb");
  const isVerbValid = !!verbValue?.trim() && !errors.verb;

  const router = useRouter();
  return (
    <div className="flex flex-col items-center gap-2 bg-gray-100/30 p-4 rounded-2xl">
      Form K1
      <form action="" className="relative flex flex-col gap-2">
        <button
          onClick={() => setOpenVerb(true)}
          type="button"
          className="border border-gray-300 py-1 px-2 rounded-xl flex flex-col gap-2"
        >
          verb
          <span className="text-sm font-bold">{verbValue}</span>
        </button>
        <button 
        onClick={() => router.push("/k1table?title=meysam")}
        className="border border-gray-300 py-1 px-2 rounded-xl" type="button">go k1</button>
        <OptionModal1
          setValue={setValue}
          register={register}
          isOpen={openOption1}
          onClose={() => setOpenOption1(false)}
        />
        {openVerb && (
          <VerbModal
            register={(name: string) =>
              register(name as "verb", {
                required: "Verb اجباری است",
                validate: (v) =>
                  v?.trim().length > 0 || "Verb نباید خالی/فقط فاصله باشد",
              })
            }
            onClose={() => setOpenVerb(false)}
          />
        )}
        {isVerbValid && !openVerb && (
          <>
            <button
              onClick={() => setOpenOption1(true)}
              className="border border-gray-300 py-1 px-2 rounded-xl flex flex-col gap-2"
              type="button"
            >
              Option 1
              <span className="text-sm font-bold">{opt1}</span>
            </button>

            <button
              className="border border-gray-300 py-1 px-2 rounded-xl"
              type="button"
            >
              Option 2
            </button>
          </>
        )}
      </form>
    </div>
  );
}
