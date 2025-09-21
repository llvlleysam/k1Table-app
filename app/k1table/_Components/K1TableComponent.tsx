"use client";

import useK1Store from "@/store/StoreK1";
import K1Column from "./K1Column";
import FormK1 from "./FormK1";
import BtnsHandelSteps from "./BtnsHandelSteps";



export default function K1TableComponent({ input }: { input: string }) {
  const { k1Table, setK1Table } = useK1Store();
//   setK1Table({ input: input as string , value: "test" });
//   console.log("k1Table : ", k1Table);
  return <div className="flex flex-col gap-2 justify-around h-full items-center">
    <>
    <h1 className="w-full bg-amber-400 text-black font-bold py-1 rounded-xl text-center drop-shadow"> جدول K1</h1>
    <div className="flex flex-row gap-2 justify-center w-full">
        <FormK1 input={input}/>
        {Object.keys(k1Table).map((key) => {
            if(k1Table[key].value === "" && key !== "verb" && key !== input) return
            return<K1Column key={key} title={k1Table[key].persianTitle} value={k1Table[key].value} color={k1Table[key].color} input={key}/>
        })}
        
    </div>
    </>
    <BtnsHandelSteps input={input}/>
  </div>;
}
