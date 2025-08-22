import "./App.css";
import { useReducer } from "react";

interface State {
  payload: string; // stores calculation string
  input: string; // current number being typed
  currentSine?: string; // current operator
}

interface Action {
  event: string;
}

function reducer(state: State, action: Action): State {
  const { event } = action;

  // number pressed
  if (Array.from({ length: 10 }, (_, i) => i.toString()).includes(event)) {
    return {
      ...state,
      input: state.input !== "0" ? state.input + event : event,
    };
  }

  // operator pressed (+ or -)
  if (["-", "+"].includes(event)) {
    return {
      ...state,
      payload: state.payload
        ? state.payload + ` ${state.currentSine || ""} ${state.input}`
        : state.input,
      input: "0",
      currentSine: event,
    };
  }

  // equals pressed
  if (event === "=") {
    const expression =
      state.payload +
      (state.currentSine ? ` ${state.currentSine} ${state.input}` : "");
    try {
      // eslint-disable-next-line no-eval
      const result = eval(expression);
      return {
        payload: "",
        input: String(result),
        currentSine: undefined,
      };
    } catch (e) {
      return { ...state, input: "Error" };
    }
  }

  // clear last digit
  if (event === "Clear") {
    return {
      ...state,
      input: state.input.length > 1 ? state.input.slice(0, -1) : "0",
    };
  }

  // reset calculator
  if (event === "Reset") {
    return { payload: "", input: "0", currentSine: undefined };
  }

  return state;
}

export default function App() {
  const [state, dispatcher] = useReducer(reducer, {
    input: "0",
    payload: "",
  });

  const MyButton = function ({
    value,
    textColor = "white",
    bgColor = "red",
    size = { height: "30%", width: "calc(100% / 4 - 6px)" },
  }: {
    value: string;
    bgColor?: string;
    textColor?: string;
    size?: { height: string; width: string };
  }) {
    return (
      <button
        className="text-center m-[3px] rounded cursor-pointer"
        style={{
          color: textColor,
          backgroundColor: bgColor,
          width: size.width,
          height: size.height,
        }}
        onClick={() => dispatcher({ event: value })}
      >
        {value}
      </button>
    );
  };

  return (
    <main className="w-[30%] h-[70vh] mx-auto mt-10 border border-[#ccc] rounded-[5px] p-5 flex flex-col">
      <div className="bg-[#414141] w-full h-[70px] rounded-[5px] p-5 flex flex-col justify-center items-end font-mono">
        <p className="text-[#ccc] text-[20px]">{state.payload}</p>
        <p className="text-white text-[30px]">{state.input}</p>
      </div>
      <div className="w-full h-[60%] flex flex-wrap mt-2">
        {Array.from({ length: 10 }, (_, i) => i.toString()).map((value) => (
          <MyButton key={value} value={value} />
        ))}
        {["-", "+"].map((value) => (
          <MyButton key={value} value={value} bgColor="blue" />
        ))}
        {["=", "Clear", "Reset"].map((value) => (
          <MyButton
            key={value}
            value={value}
            bgColor="yellow"
            textColor="black"
            size={{ width: "calc(100% / 3 - 6px)", height: "30%" }}
          />
        ))}
      </div>
    </main>
  );
}
