"use client";

import useK1Store from "@/store/StoreK1";
import { useRouter } from "next/navigation";

export default function BtnsHandelSteps({input}: {input: string}) {
    const router = useRouter();
    const { k1Table, setK1Table } = useK1Store();
    const data = k1Table[input as string];
    function next() {
        if(data.nextStep) {
            router.push(`/k1table?input=${data.nextStep}`);
        }
    }
    function back() {
        if(data.prevStep) {
            router.push(`/k1table?input=${data.prevStep}`);
        }
    }
  return (
    <div className="flex flex-row gap-2">
      <button onClick={back} disabled={data.prevStep ? false : true} className="bg-red-500 border border-gray-300 py-1 px-2 rounded-xl disabled:bg-gray-400" type="button">back</button>
      <button onClick={next} disabled={data.nextStep ? false : true} className="bg-green-500 border border-gray-300 py-1 px-2 rounded-xl disabled:bg-gray-400" type="button">next</button>
    </div>
  )
}
