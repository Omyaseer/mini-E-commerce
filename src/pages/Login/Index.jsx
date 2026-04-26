import "./index.css";
import LoginForm from "../../components/Login/Login.jsx";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const Navigation = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      Navigation("/");
    }
  }, []);

  return (
    <section className="flex section1 flex-col grow min-h-screen w-full">
      
      {/* Stars Background */}
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>
      <span className="star"></span>

      <div className="container m-auto">
        <LoginForm />
      </div>
    </section>
  );
}
