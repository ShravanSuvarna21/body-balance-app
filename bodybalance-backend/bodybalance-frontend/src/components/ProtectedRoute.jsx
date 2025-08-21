// // components/PrivateRoute.jsx
// import { Navigate } from "react-router-dom";
// import { useSelector } from "react-redux";

// export default function PrivateRoute({ children, roles }) {
//   const { data, isLoggedIn } = useSelector((state) => state.user);

//   if (!isLoggedIn) {
//     return <Navigate to="/login" />;
//   }

//   if (roles && !roles.includes(data.role)) {
//     return <Navigate to="/unauthorised" />;
//   }

//   return children;
// }
