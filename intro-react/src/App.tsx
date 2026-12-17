import { Link } from "react-router";
import style from "./App.module.css";
import Button from "./components/Button";

function App() {
  return (
    <>
      <h1 className="text-red-500">HALO</h1>
      <Button text="Submit" backgroundColor="red" />
    </>
  );
}

export default App;
