import { useEffect, useState } from "react";
import axios from "../Axios";
import Swal from "sweetalert2";
import { CSVLink } from "react-csv";
import "bootstrap-icons/font/bootstrap-icons.css";
import withReactContent from "sweetalert2-react-content";

export default function PendingClient() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const MySwal = withReactContent(Swal);

  const fetchClients = async () => {
    try {
      const response = await axios.get("/user/pending-clients", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setClients(response.data);
      MySwal.fire({
        toast: true,
        position: "top-end",
        icon: "info",
        title: "Pending client list loaded!",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    } catch (err) {
      Swal.fire("Error", "Failed to fetch pending clients", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleApprove = async (id) => {
    try {
      await axios.patch(`/users/${id}/approveClient`, {}, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setClients((prev) => prev.filter((c) => c._id !== id));
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Client approved!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch {
      Swal.fire("Error", "Approval failed", "error");
    }
  };

  const handleReject = async (id) => {
    const result = await Swal.fire({
      title: "Reject Client?",
      text: "Are you sure you want to reject this client?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, reject",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`/users/${id}/rejectClient`, {
          headers: { Authorization: localStorage.getItem("token") },
        });
        setClients((prev) => prev.filter((c) => c._id !== id));
        Swal.fire("Rejected", "Client has been rejected", "info");
      } catch {
        Swal.fire("Error", "Rejection failed", "error");
      }
    }
  };

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportData = filteredClients.map((client) => ({
    Name: client.name,
    Email: client.email,
    Contact: client.contact || "-",
  }));

  return (
    <div className="container-fluid mt-4">
      {/* Header */}
      <div className="row align-items-center mb-3">
        <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
          <h3 className="text-gradient-pending">Pending Clients</h3>
          <p className="text-light small mb-0">
            Showing <strong>{filteredClients.length}</strong> pending clients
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
            filename="pending_clients.csv"
            className="btn btn-outline-warning btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
          >
            ⬇️ Export CSV
          </CSVLink>

          <button
            onClick={fetchClients}
            className="btn btn-outline-light btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
            title="Reload list"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-white">Loading...</p>
      ) : filteredClients.length === 0 ? (
        <div className="text-center text-warning mt-4">
          <i className="bi bi-inbox fs-1 mb-2 d-block"></i>
          <p className="fs-5">You're all caught up – no pending clients right now! 🎉</p>
        </div>
      ) : (
        <div className="table-responsive" style={{ overflowX: "auto", minWidth: "1000px" }}>
          <table className="table table-dark table-striped table-hover table-bordered align-middle">
            <thead className="table-dark text-warning">
              <tr>
                <th className="text-warning">Name</th>
                <th className="text-warning">Email</th>
                <th className="text-warning">Contact</th>
                <th className="text-warning">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client._id}>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.contact || "-"}</td>
                  <td>
                    <button
                      onClick={() => handleApprove(client._id)}
                      className="btn btn-success btn-sm me-2"
                    >
                      ✅ Approve
                    </button>
                    <button
                      onClick={() => handleReject(client._id)}
                      className="btn btn-danger btn-sm"
                    >
                      ❌ Reject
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
