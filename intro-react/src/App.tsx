import { Link } from "react-router";
import style from "./App.module.css";

function App() {
  return (
    <>
      <div>
        <div className={style.first}>
          <h1 style={{ color: "white" }}>Ini Welcome Page</h1>
        </div>
        <div>
          <Link to="/login">login</Link> <br />
          <Link to="/register">RegisterPage</Link>
        </div>
      </div>
    </>
  );
}

export default App;
