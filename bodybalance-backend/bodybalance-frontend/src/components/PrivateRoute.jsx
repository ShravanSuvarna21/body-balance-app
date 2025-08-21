<<<<<<< HEAD
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Spinner } from "react-bootstrap"; // or any loading indicator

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
=======
import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"
export default function PrivateRoute(props){
    const {data}=useSelector((state)=>{
        return state.user
    })
    if(localStorage.getItem('token') && data){
        return props.children
    }else if(localStorage.getItem('token')&&!data){
        return false   
    }else{
        return <Navigate to='/login' />
    }
}
>>>>>>> ae0cd92ccb0b6db174ec67e887a7a9f0d4f6c69c
