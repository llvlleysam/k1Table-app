export default function ChildOption2({isOpen,onClose,val}: {isOpen: boolean, onClose: () => void,val: ({text,permission}: {text: string; permission: boolean}) => void}) {
    function inputVal(e: any) {
      val({ text: e.target.value, permission: false });
    }

    function selectVal(text: string) {
      val({ text, permission: true });
    }
  return (
    <>
    {isOpen && <div className="absolute top-0 left-0 flex flex-col gap-2 bg-orange-500 z-10 p-2 items-center justify-center">Child Option 2
    <button className="border border-gray-300 py-1 px-2 rounded-xl" type="button" onClick={() => selectVal("12")}>12</button>
    <button className="border border-gray-300 py-1 px-2 rounded-xl" type="button" onClick={() => selectVal("22")}>22</button>
    <button className="border border-gray-300 py-1 px-2 rounded-xl" type="button" onClick={() => selectVal("32")}>32</button>
    <button className="border border-gray-300 py-1 px-2 rounded-xl" type="button" onClick={() => selectVal("42")}>42</button>
    <label htmlFor="">Your Answer
    <input type="text" name="" id="" className="border border-gray-300 py-1 px-2 rounded-xl" onChange={inputVal}/>
    </label>
    <button onClick={onClose} className="border border-gray-300 py-1 px-2 rounded-xl" type="button">back</button>
    </div>}
    </>
  )
}