// components/ProtectedRoute.tsx
import { Navigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect, useState, ReactNode } from "react";
import userProfileStore from "@/store/userProfileStore";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { userData, setUserProfile } = userProfileStore();
  const [loading, setLoading] = useState<boolean>(true);
  const [isAuth, setIsAuth] = useState<boolean>(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const client = await axios.get(
          `${import.meta.env.VITE_API_URI}/api/user/auth/verification`,
          { withCredentials: true }
        );

        const user = client.data.user;
        setIsAuth(true);
        setUserRole(user.role);
        setUserProfile(user);

        localStorage.setItem("currentUser", JSON.stringify({
          ...user,
          fullName: user.name,
          department: user.organizationAddress,
          organization: user.organizationCategory,
        }));
        localStorage.setItem("isAuthenticated", "true");
      } catch (error) {
        setIsAuth(false);
        setUserRole(null);
      } finally {
        setLoading(false);
      }
    };

    verifyUser();
  }, []);

  if (loading) return <div>Loading...</div>;

  // If not authenticated, go to homepage
  if (!isAuth) return <Navigate to="/" replace />;

  // If authenticated but accessing wrong dashboard, redirect properly
  if (userRole === "admin" && location.pathname.startsWith("/user"))
    return <Navigate to="/admin/overview" replace />;
  if (userRole === "professor" && !location.pathname.startsWith("/professor"))
    return <Navigate to="/professor" replace />;
  if (userRole === "user" && !location.pathname.startsWith("/user"))
    return <Navigate to="/user" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;
