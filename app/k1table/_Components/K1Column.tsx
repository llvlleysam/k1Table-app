"use client";

import useK1Store from "@/store/StoreK1";

export default function K1Column({title,value ,color ,input}: {title: string, value: string , color?: string , input: string}) {
    const {changeFormStatus} = useK1Store()
  return (
    <div
      onClick={() => changeFormStatus({ bol: true, input: input })}
      style={{ backgroundColor: color }}
      key={title}
      className={`w-[100px] flex flex-col items-center gap-2 p-4 rounded-2xl ${color || "bg-green-400"}`}
    >
      <h1 className={`text-black font-bold`}>{title}</h1>
      <p className="text-black">{value}</p>
    </div>
  );
}
