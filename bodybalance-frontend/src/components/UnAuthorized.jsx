import { useEffect } from "react";
import Swal from "sweetalert2";

export default function UnAuthorized() {
  useEffect(() => {
    Swal.fire({
      icon: "error",
      title: "Unauthorized",
      text: "You don’t have access to this page",
    });
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="text-center border p-4 rounded bg-light shadow">
        <h2 className="text-danger mb-3">🚫 Access Denied</h2>
        <a href="/" className="btn btn-primary mt-3">Go to Home</a>
      </div>
    </div>
  );
}
