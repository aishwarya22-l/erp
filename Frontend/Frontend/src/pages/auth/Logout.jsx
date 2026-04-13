import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Logout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const doLogout = async () => {
      try {
        await logout();
      } finally {
        navigate("/", { replace: true });
      }
    };

    doLogout();
  }, [logout, navigate]);

  return <div style={{ padding: "32px", textAlign: "center" }}>Logging out...</div>;
}
