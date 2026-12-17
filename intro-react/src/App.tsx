import { Link } from "react-router";
import "./App.css";
import Button from "./components/Button";

function HomePage() {
  return (
    <>
      <h1 style={{ backgroundColor: "red", color: "white", fontSize: "32px" }}>
        Home Page
      </h1>
      <Link to="/login" className="first">
        Login
      </Link>
      <Link to="/register">Register</Link>
      <Button text="Submit" backgroundColor="red" />
    </>
  );
}

export default HomePage;
