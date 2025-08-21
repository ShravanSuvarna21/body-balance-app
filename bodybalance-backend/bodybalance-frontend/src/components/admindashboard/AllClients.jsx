import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchAllUsers } from "../../slices/UserListSlice";
import { CSVLink } from "react-csv";
import "bootstrap-icons/font/bootstrap-icons.css";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export default function AllClients() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.userList);
  const [searchTerm, setSearchTerm] = useState("");
  const [assignmentFilter, setAssignmentFilter] = useState("all");
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    dispatch(fetchAllUsers()).then(() => {
      MySwal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Approved client list loaded!",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    });
  }, [dispatch]);

  if (loading || users === null) return <p className="text-white">Loading...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  // Filter approved clients
  const filteredClients = users
    .filter((user) => user.role === "client" && user.isApproved)
    .filter((client) => {
      const matchSearch =
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchAssignment =
        assignmentFilter === "all"
          ? true
          : assignmentFilter === "assigned"
          ? !!client.assignedCoach
          : !client.assignedCoach;

      return matchSearch && matchAssignment;
    });

  // For export
  const exportData = filteredClients.map((client) => ({
    Name: client.name,
    Email: client.email,
    Contact: client.contact || "-",
    AssignedCoach: client.assignedCoach.name || "Not Assigned",
  }));

  const handleViewClient = (client) => {
    MySwal.fire({
      title: `<strong>${client.name}'s Profile</strong>`,
      html: `
        <p><strong>Email:</strong> ${client.email}</p>
        <p><strong>Contact:</strong> ${client.contact || "-"}</p>
        <p><strong>Status:</strong> ✅ Approved</p>
        <p><strong>Assigned Coach:</strong> ${client.assignedCoach?.name || "Not Assigned"}</p>
      `,
      icon: "info",
      confirmButtonText: "Close",
      customClass: {
        popup: "text-start",
      },
    });
  };

  return (
    <div className="container-fluid mt-4">
      {/* Header */}
      <div className="row align-items-center mb-3">
        <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
          <h3 className="text-gradient-client">
            Approved Clients
          </h3>
          <p className="text-light small mb-0">
            Showing <strong>{filteredClients.length}</strong> clients
          </p>
        </div>

        {/* Controls */}
        <div className="col-lg-6 col-md-12 d-flex justify-content-lg-end flex-wrap gap-2">
         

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
            data={exportData}
            filename="approved_clients.csv"
            className="btn btn-outline-primary btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
          >
            ⬇️ Export CSV
          </CSVLink>
        </div>
      </div>

      {/* Table */}
      {filteredClients.length === 0 ? (
        <p className="text-warning">No approved clients found.</p>
      ) : (
        <div className="table-responsive" style={{ overflowX: "auto", minWidth: "1000px" }}>
          <table className="table table-dark table-striped table-hover table-bordered align-middle">
            <thead className="table-dark text-primary">
              <tr>
                <th className="text-primary">Name</th>
                <th className="text-primary">Email</th>
                <th className="text-primary">Contact</th>
                <th className="text-primary">Assigned Coach</th>
                <th className="text-primary">Approved</th>
                <th className="text-primary">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client._id}>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.contact || "-"}</td>
                  <td>{client.assignedCoach.name || <span className="text-warning">Not Assigned</span>}</td>
                  <td>
                    <i className="bi bi-check-circle-fill text-success fs-6" title="Approved"></i>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm	btn-outline-primary"
                      onClick={() => handleViewClient(client)}
                    >
                     👁 View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="text-end mt-2 text-muted small">
        ⬇ Exported file includes only visible (filtered) clients.
      </div>
    </div>
  );
}
