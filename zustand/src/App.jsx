import "./App.css";
import  {Routes, Route} from "react-router";
import Home from "./component/Home";
import Shop from "./component/shop";


function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        <Route path={"/shop"} element={<Shop/>} />
      </Routes>
    </>
  );
}

export default App;
