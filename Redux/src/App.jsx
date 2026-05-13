import "./App.css";
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment } from "/src/features/counter/counterSlice";

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <div>
        <div>
          <button className="py-2 px-3"
            aria-label="Increment value"
            onClick={() => dispatch(increment())}
          >
            Increment
          </button>
          <span>{count}</span>
          {/* <button
            aria-label="Decrement value"
            onClick={() => dispatch(decrement())}
          >
            Decrement
          </button> */}
        </div>
      </div>
    </>
  );
}

export default App;
