import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Spinner } from "react-bootstrap"; 

export default function PrivateRoute({ children, allowedRoles = [] }) {
  const { account, loading } = useSelector((state) => state.user);
  const token = localStorage.getItem("token");

  if (!token) return <Navigate to="/access-denied" />;


  if (!account) return <Navigate to="/access-denied" />;
   if (!account || !account.role) {

  return (
     <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
        <Spinner animation="border" variant="primary" />
      </div>
  ); 
}
 

  if (allowedRoles.length > 0 && !allowedRoles.includes(account.role)) {
    return <Navigate to="/access-denied" />;
  }

  

  return children;
}
