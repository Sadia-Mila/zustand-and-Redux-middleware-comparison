import "./App.css";
import useCount from "./store/count";


function App() {
const {count, increment, decrement, reset } = useCount()


  return (
    <>
     <div className="py-20 h-screen max-w-340 m-auto bg-amber-200 text-center">
      <h2 onClick ={count} className="py-2 px-5 bg-amber-600 rounded-lg text-white inline-block mb-6 text-2xl font-bold">{count}</h2>
      <div className="flex justify-center items-center text-white gap-x-3 text-bold">
        <button onClick ={increment} className="py-2 px-5 bg-amber-500 rounded-lg ">Increment +</button>
      
        <button onClick = {decrement} className="py-2 px-5 bg-amber-500 rounded-lg ">Decrement +</button>
        <button onClick ={reset} className="py-2 px-5 bg-amber-500 rounded-lg ">Reset</button>
      </div>

     </div>
    </>
  );
}

export default App;
