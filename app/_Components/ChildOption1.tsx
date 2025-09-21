export default function ChildOption1({
  isOpen,
  onClose,
  val,
}: {
  isOpen: boolean;
  onClose: () => void;
  val: ({ text, permission }: { text: string; permission: boolean }) => void;
}) {
  function inputVal(e: any) {
    val({ text: e.target.value, permission: false });
  }
  function selectVal(text: string) {
    val({ text, permission: true });
  }
  return (
    <>
      {isOpen && (
        <div className="absolute top-0 left-0 flex flex-col gap-2 bg-red-500 z-10 p-2 items-center justify-center">
          Child Option 1
          <button
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
            onClick={() => selectVal("11")}
          >
            11
          </button>
          <button
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
            onClick={() => selectVal("21")}
          >
            21
          </button>
          <button
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
            onClick={() => selectVal("31")}
          >
            31
          </button>
          <button
            className="border border-gray-300 py-1 px-2 rounded-xl"
            type="button"
            onClick={() => selectVal("41")}
          >
            41
          </button>
          <label htmlFor="">
            Your Answer
            <input
              type="text"
              name=""
              id=""
              className="border border-gray-300 py-1 px-2 rounded-xl"
              onChange={inputVal}
            />
          </label>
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
