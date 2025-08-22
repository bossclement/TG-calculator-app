import { useCallback, useContext, useState, type JSX } from "react";
import { ToDoContext } from "../App";

export default function Header(): JSX.Element {
  const [name, setName] = useState("");
  const { list, setList } = useContext(ToDoContext);

  const nameChange = function (event: any) {
    const code = event.target.value.toLowerCase().charCodeAt(0);
    if (code >= 97 && code <= 122) setName(event.target.value);
    else if (isNaN(code)) setName("");
  };

  const addToDo = useCallback(() => {
    if (name.trim() !== "") {
      setList([...new Set([...list!, name])]);
      console.log("added to list");
      setName("");
    } else {
      alert("Task is empty");
    }
  }, [name]);

  return (
    <>
      <header className="bg-green-600 py-[15px] w-full  text-center">
        <h1 className="text-[23px] font-bold text-black w-full">ToDo App</h1>
      </header>
      <div className="flex w-full my-5">
        <input
          type="text"
          value={name}
          onChange={nameChange}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              addToDo();
            }
          }}
          className="border border-[#ccc] focus:border-[#27ff4f] focus:border-2 outline-none rounded-[3px] px-[10px] py-[3px] flex-1"
        />
        <span className="px-10 py-[5px] bg-green-600 rounded-[3px] ml-2 cursor-pointer">
          Clear
        </span>
      </div>
    </>
  );
}
