"use client";

import useK1Store from "@/store/StoreK1";
import { useForm } from "react-hook-form";
import FormIsOptions from "./FormIsOptions";

export default function FormK1({ input }: { input: string }) {
  // استیت دریافت از استور
  const { FormStatus, changeFormStatus, setK1Table, k1Table } = useK1Store();
  // گرفتن داده از استور با توجه به مقدار سرچ پارام برای نمایش فرم
  const data = k1Table[FormStatus.input as string];
  console.log("data : ", data);
  // ساخت فرم
  const { register, handleSubmit, reset ,setValue} = useForm({
    defaultValues: { value: "" },
  });
  // ارسال داده
  function onSubmit(data: any) {
    setK1Table({ input: FormStatus.input as string, value: data.value });
    reset();
    changeFormStatus({ bol: false, input: "" });
  }

  if(data?.Options?.length ?? 0 > 0) return<FormIsOptions setK1Table={setK1Table} changeFormStatus={changeFormStatus} FormStatus={FormStatus} data={data} onSubmit={onSubmit} register={register} handleSubmit={handleSubmit} setValue={setValue} reset={reset}/> 


  return (
    FormStatus.isOpen && (
      <div
        onClick={() => changeFormStatus({ bol: false, input: "" })}
        className="absolute top-0 left-0 bg-black/50 w-full h-full flex flex-col items-center justify-center"
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-2 bg-gray-100/30 p-4 rounded-2xl"
        >
          <h1>FORM</h1>
          {/* اگر نیاز به تکست باشد */}
          {data.textInput && (
            <label htmlFor="" className="flex flex-col gap-2">
              Text :
              <input
                {...register("value")}
                type="text"
                className="border border-gray-300 py-1 px-2 rounded-xl"
              />
            </label>
          )}
          <button
            className="w-full bg-pink-500 border border-gray-300 py-1 px-2 rounded-xl"
            type="submit"
          >
            send
          </button>
        </form>
      </div>
    )
  );
}
