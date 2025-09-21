"use client";
import { redirect } from "next/navigation";

export default function Home() {
  return (
    <div
    className="flex flex-col w-full h-full justify-center items-center text-black">home page
      <button className="bg-green-500 border border-gray-300 py-1 px-2 rounded-xl" onClick={() => redirect("/k1table?input=verb")}>start</button>
    </div>
  );
}
