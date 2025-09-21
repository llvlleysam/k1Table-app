"use client";
export default function VerbModal({ register , onClose }: { register: any; onClose: ()=>void }) {
  return (
    <label htmlFor="" className="absolute top-0 left-0 flex flex-row gap-2 bg-pink-500 z-10 p-2 items-center justify-center">
      verb :
      <input
        type="text"
        {...register("verb")}
        className="border border-gray-300 py-1 px-2 rounded-xl"
      />
      <button onClick={onClose} className="border border-gray-300 py-1 px-2 rounded-xl">ok</button>
    </label>
  );
}
