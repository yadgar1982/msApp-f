
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { http } from "../../Modules/http";
import YadgarLayout from "./YadgarLayout";

const ProtectedYadgarLayout = () => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const { data } = await http().get("/api/auth/session", {
  withCredentials: true,
});

       const role = String(data?.user?.role || "")
  .trim()
  .toLowerCase();

const isYadgar =
  data?.authenticated === true &&
  role === "manager";

        if (isMounted) {
          setAuthorized(isYadgar);
        }
      } catch (error) {
        console.error(
          "YADGAR SESSION ERROR:",
          error.response?.data || error.message
        );

        if (isMounted) {
          setAuthorized(false);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    checkSession();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!authorized) {
    return <Navigate to="/404" replace />;
  }

  return (
    <YadgarLayout>
      <Outlet />
    </YadgarLayout>
  );
};

export default ProtectedYadgarLayout;
