import { useEffect, useState } from "react";
import axios from "../Axios";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function UnassignedClient() {
  const [clients, setClients] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [selectedCoaches, setSelectedCoaches] = useState({});
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUnassignedClients = async () => {
    try {
      const res = await axios.get("/admin/unassigned-clients", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setClients(res.data);
    } catch (err) {
      console.error("Error fetching clients", err);
    }
  };

  const fetchApprovedCoaches = async () => {
    try {
      const res = await axios.get("/user/approved-coaches", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setCoaches(res.data);
    } catch (err) {
      console.error("Error fetching coaches", err);
    }
  };

  useEffect(() => {
    fetchUnassignedClients();
    fetchApprovedCoaches();
  }, []);

  const handleAssignCoach = async (clientId) => {
    const coachId = selectedCoaches[clientId];
    if (!coachId) {
      Swal.fire("Select Coach", "Please select a coach before assigning.", "warning");
      return;
    }

    try {
      await axios.post(
        "/admin/assign-coach",
        { clientId, coachId },
        {
          headers: { Authorization: localStorage.getItem("token") },
        }
      );
      toast.success("✅ Coach assigned successfully");
      setClients((prev) => prev.filter((client) => client._id !== clientId));
      setSelectedCoaches((prev) => {
        const updated = { ...prev };
        delete updated[clientId];
        return updated;
      });
    } catch (err) {
      console.error("Error assigning coach", err);
      Swal.fire("Error", "Failed to assign coach", "error");
    }
  };

  const handleView = (client) => {
    Swal.fire({
      title: `<strong>${client.name}'s Profile</strong>`,
      html: `
        <p><strong>Email:</strong> ${client.email}</p>
        <p><strong>Contact:</strong> ${client.contact}</p>
        <p><strong>Status:</strong> 🚫 Unassigned</p>
      `,
      icon: "info",
      confirmButtonText: "Close",
      customClass: { popup: "text-start" },
    });
  };

  const filteredClients = clients.filter((client) =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid mt-4">
      <div className="row align-items-center mb-3">
        <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
          <h3 className="text-danger">Unassigned Clients</h3>
          <p className="text-light small mb-0">
            Showing <strong>{filteredClients.length}</strong> unassigned clients
          </p>
        </div>

        <div className="col-lg-6 col-md-12 d-flex justify-content-lg-end flex-wrap gap-2">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search by name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              maxWidth: "250px",
              height: "32px",
              padding: "4px 10px",
              background: "white",
              fontSize: "0.875rem",
            }}
          />

          <button
            className="btn btn-outline-light btn-sm"
            onClick={() => {
              fetchUnassignedClients();
              toast.info("🔄 Refreshed client list");
            }}
            style={{ height: "32px", lineHeight: "18px" }}
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {filteredClients.length === 0 ? (
        <div className="text-center text-warning mt-4">
          <i className="bi bi-person-x fs-1 mb-2 d-block text-danger"></i>
          <p className="fs-5 text-danger">All clients are assigned! 🎉</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-dark table-hover table-bordered align-middle">
            <thead className="table-dark text-warning">
              <tr>
                <th className="text-danger">Name</th>
                <th className="text-danger">Email</th>
                <th className="text-danger">Contact</th>
                <th className="text-danger">Requested On</th>
                <th className="text-danger">Assign Coach</th>
                <th className="text-danger">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client._id}>
                  <td>{client.name}</td>
                  <td>{client.email}</td>
                  <td>{client.contact || "-"}</td>
                  <td>{new Date(client.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select
                      className={`form-select form-select-sm bg-dark text-white border-2 rounded ${
                        selectedCoaches[client._id] ? "border-success" : "border-danger"
                      }`}
                      value={selectedCoaches[client._id] || ""}
                      onChange={(e) =>
                        setSelectedCoaches({
                          ...selectedCoaches,
                          [client._id]: e.target.value,
                        })
                      }
                    >
                      <option value="">Select a coach</option>
                      {coaches.map((coach) => (
                        <option key={coach._id} value={coach._id}>
                          {coach.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-danger me-2"
                      onClick={() => handleView(client)}
                    >
                      👁️ View
                    </button>
                    <button
                      onClick={() => handleAssignCoach(client._id)}
                      className={`btn btn-sm ${
                        selectedCoaches[client._id] ? "btn-primary" : "btn-danger"
                      }`}
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={1500} hideProgressBar />
    </div>
  );
}
