import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchAllUsers } from "../../slices/UserListSlice";
import { CSVLink } from "react-csv";
import "bootstrap-icons/font/bootstrap-icons.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


export default function AllUsers() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.userList);

  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

useEffect(() => {
  dispatch(fetchAllUsers()).then(() => {
    toast.success("User list loaded successfully!");
  });
}, [dispatch]);


  // Handle loading
  if (loading || users === null) {
    return <p className="text-white">Loading...</p>;
  }

  // Handle error
  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  // Filter logic
  const filteredUsers = users
    .filter((user) => user.role !== "admin")
    .filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());

      if (roleFilter === "all") return matchesSearch;
      if (roleFilter === "approved") return user.isApproved && matchesSearch;
      if (roleFilter === "pending") return !user.isApproved && matchesSearch;
      return user.role === roleFilter && matchesSearch;
    });

  return (
   <div className="container mt-4">
  {/* Top Heading */}
  <div className="row align-items-center mb-3">
    <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
         <h3 className="mb-0 d-flex align-items-center" style={{ fontSize: "1.75rem", fontWeight: "600" }}>
      <span className="text-gradient-users">All Registered Users</span>
      <small
        className="ms-2"
        style={{ color: "#ccc", fontSize: "1rem", fontStyle: "italic" }}
      >
        (excluding admin)
      </small>
    </h3>

    <p className="text-light small mb-0">
      Showing <strong>{filteredUsers.length}</strong> users
      <span className="ms-2" style={{ color: "#888" }}>
        (Admins: {users.filter((u) => u.role === "admin").length})
      </span>
    </p>


    </div>


        {/* Filter/Search/Export */}
        <div className="col-lg-6 col-md-12 d-flex justify-content-lg-end flex-wrap gap-2">
          <select
            className="form-select form-select-sm"
            style={{ maxWidth: "140px", height: "32px" }}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="coach">Coach</option>
            <option value="client">Client</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
          </select>

          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              maxWidth: "220px",
              height: "32px",
              padding: "4px 10px",
              fontSize: "0.875rem",
               background: "white",
            }}
          />

          <CSVLink
            data={filteredUsers}
            filename="user_list.csv"
            className="btn btn-outline-info btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
          >
            ⬇️ Export CSV
          </CSVLink>
        </div>
      </div>

      {/* Table Section */}
      {filteredUsers.length === 0 ? (
        <p className="text-warning">No users found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-striped table-hover table-bordered align-middle">
            <thead className="table-dark text-info">
              <tr>
                <th className="text-info">Name</th>
                <th className="text-info">Email</th>
                <th className="text-info">Role</th>
                <th className="text-info">Approved</th>
                <th className="text-info">Contact</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`badge ${
                        user.role === "coach"
                          ? "bg-info text-dark"
                          : user.role === "client"
                          ? "bg-success"
                          : "bg-secondary"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    {user.isApproved ? (
                      <i
                        className="bi bi-check-circle-fill text-success fs-6"
                        title="Approved"
                      ></i>
                    ) : (
                      <i
                        className="bi bi-x-circle-fill text-danger fs-6"
                        title="Pending"
                      ></i>
                    )}
                  </td>
                  <td>{user.contact || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Note */}
      <div className="text-end mt-2 text-muted small">
        ⬇ Exported file includes only visible (filtered) users.
      </div>
      <ToastContainer position="top-right" autoClose={1000} hideProgressBar />

    </div>
  );
}
