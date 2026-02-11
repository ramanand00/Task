import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      const token = localStorage.getItem("token");

      if (token) {
        navigate("/home");
      } else {
        navigate("/login");
      }
    }, 3000);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-blue-600 text-white text-3xl font-bold">
      Welcome to RiseUpTech Task Manager 🚀
    </div>
  );
};

export default Welcome;
