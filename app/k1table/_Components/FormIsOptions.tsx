"use client";

import { K1TableModel } from "@/store/StoreK1";
import { useState } from "react";
import { UseFormHandleSubmit, UseFormRegister, UseFormReset, UseFormSetValue } from "react-hook-form";
type TData={
  title: string;
  persianTitle: string;
  value: string;
  color: string;
  nextStep: string;
  prevStep: string;
  order: number;
  textInput: boolean;
  Options: { titleOpt: string; valueOpt: string; idOpt: string }[] | null;
  subOptions: { titleSubOpt: string; valueSubOpt: string; idSubOpt: string; idOpt: string }[] | null;
};
export default function FormIsOptions({
    setK1Table,
  changeFormStatus,
  FormStatus,
  data,
  onSubmit,
  register,
  handleSubmit,
  setValue,
  reset
}: {
  setK1Table: <K extends keyof K1TableModel>(args: { input: K; value: string }) => void;
  changeFormStatus: ({ bol, input }: { bol: boolean; input: string }) => void;
  FormStatus: { isOpen: boolean; input: string };
  data: TData;
  onSubmit: (data: any) => void;
  register: UseFormRegister<any>;
  handleSubmit: UseFormHandleSubmit<any>;
  setValue: UseFormSetValue<any>;
  reset: UseFormReset<any>;
}) {
    const [statusForm, setStatusForm] = useState({isOpenForm: false, choiceOption: ""});
    function setVal(text: string) {
        setValue("value", text, {shouldDirty: true, shouldTouch: true, shouldValidate: true})
    }
  return (
    FormStatus.isOpen && (
      <div
        // onClick={() => changeFormStatus({ bol: false, input: "" })}
        className="absolute top-0 left-0 bg-black/50 w-full h-full flex flex-col items-center justify-center"
      >
        {/* دکمه های آپشن ها */}
        <div className="flex flex-col items-center gap-2 bg-gray-100/30 p-4 rounded-2xl">
          {data.Options?.map(
            (item: { titleOpt: string; valueOpt: string; idOpt: string }) => (
              <button
                key={item.idOpt}
                onClick={() => {
                    if(item.titleOpt === "∅"){
                        // ارسال داده
                        handleSubmit(onSubmit);
                        // ست شدن مقدار بر روی value
                        setK1Table({ input: FormStatus.input as string, value: item.valueOpt });
                        // بستن فرم
                        changeFormStatus({ bol: false, input: "" });
                        // ست شدن مقدار بر روی فرم
                        setVal(item.valueOpt);
                        // پاک کردن فرم
                        reset();
                        return
                    }else{
                        // باز شدن زیر آپشن ها 
                        setStatusForm( {isOpenForm: true, choiceOption: item.idOpt})}}
                    }
                className="w-full bg-pink-500 border border-gray-300 py-1 px-2 rounded-xl"
              >
                {item.titleOpt}
              </button>
            )
          )}
        </div>
        {statusForm.isOpenForm && <form
          onSubmit={handleSubmit(onSubmit)}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center gap-2 bg-gray-100/30 p-4 rounded-2xl"
        >
          <h1>FORM IS OPTIONS</h1>
          <div>
            {/* دکمه های آپشن های زیر */}
            {data.subOptions?.map(
              (item: { titleSubOpt: string; valueSubOpt: string; idSubOpt: string; idOpt: string }) => {
                
                if(item.idOpt === statusForm.choiceOption)
               return <button
                  key={item.idSubOpt}
                  onClick={() => {
                    // ست شدن مقدار بر روی value
                    setK1Table({ input: FormStatus.input as string, value: item.valueSubOpt });
                    // changeFormStatus({ bol: false, input: "" });
                    // ست شدن مقدار بر روی فرم
                    setVal(item.valueSubOpt);
                    // setStatusForm( {isOpenForm: false, choiceOption: ""});
                }}
                  className="w-full bg-pink-500 border border-gray-300 py-1 px-2 rounded-xl"
                >
                  {item.titleSubOpt}
                </button>
              }
            )}
          </div>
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
        </form>}
      </div>
    )
  );
}
