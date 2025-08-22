import { useContext, useEffect, useState } from "react";
import { ToDoContext } from "../App";

export default function ToDoList() {
  const { list, setList } = useContext(ToDoContext);

  const removeToDo = (value: string) => {
    setList((prev: string[]) => prev.filter((v) => v !== value));
  };

  const [doneList, setDone] = useState(
    list?.map((i: string) => {
      return { item: i, isDone: false };
    }) || []
  );

  useEffect(() => {
    setDone(
      (prev) =>
        list?.map((i) => {
          const old = prev.find(({ item }) => item === i);
          return { item: i, isDone: old?.isDone || false };
        }) || []
    );
  }, [list]);

  const itemChecked = function (i: string) {
    setDone((prev) =>
      prev.map(({ item, isDone }) => {
        if (item === i) return { item, isDone: !isDone };
        return { item, isDone };
      })
    );
  };

  return (
    <ul className="w-full">
      {doneList?.map(({ item, isDone }, i) => {
        return (
          <li
            key={item}
            className={
              "h-[35px] flex justify-between items-center" +
              (i + 1 !== (list?.length || 0) && " border-b border-b-[#ccc]")
            }
          >
            <div className="flex justify-center items-baseline">
              <input
                type="checkbox"
                className="mr-2 cursor-pointer"
                checked={isDone}
                onChange={() => itemChecked(item)}
              />
              <p className={isDone ? "line-through" : ""}>{item}</p>
            </div>
            <div>
              <button
                className="cursor-pointer"
                onClick={() => removeToDo(item)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="red"
                  strokeWidth={3}
                  width="17"
                  height="17"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
