import { useEffect, useState } from "react";
import axios from "../Axios";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { CSVLink } from "react-csv";

export default function PendingCoach() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCoachIds, setSelectedCoachIds] = useState([]);
  const MySwal = withReactContent(Swal);

  const fetchCoaches = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/user/pending-coaches", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      setCoaches(response.data);
      MySwal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Pending coaches loaded",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    } catch {
      Swal.fire("Error", "Failed to fetch pending coaches", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoaches();
  }, []);

  const handleApprove = async (coachId) => {
    try {
      await axios.patch(`/users/${coachId}/approveCoach`, {}, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      Swal.fire("Approved", "Coach has been approved", "success");
      setCoaches((prev) => prev.filter((coach) => coach._id !== coachId));
      setSelectedCoachIds((prev) => prev.filter((id) => id !== coachId));
    } catch {
      Swal.fire("Error", "Failed to approve coach", "error");
    }
  };

  const handleReject = async (coachId) => {
    const result = await Swal.fire({
      title: "Reject Coach?",
      text: "Are you sure you want to reject this coach?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, reject",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`/users/${coachId}/rejectCoach`, {
          headers: { Authorization: localStorage.getItem("token") },
        });
        Swal.fire("Rejected", "Coach has been rejected", "info");
        setCoaches((prev) => prev.filter((coach) => coach._id !== coachId));
        setSelectedCoachIds((prev) => prev.filter((id) => id !== coachId));
      } catch {
        Swal.fire("Error", "Rejection failed", "error");
      }
    }
  };

  const handleView = (coach) => {
    MySwal.fire({
      title: `<strong>${coach.name}'s Profile</strong>`,
      html: `
        <p><strong>Email:</strong> ${coach.email}</p>
        <p><strong>Contact:</strong> ${coach.contact || "-"}</p>
        <p><strong>Status:</strong> ⏳ Pending</p>
      `,
      icon: "info",
      confirmButtonText: "Close",
      customClass: {
        popup: "text-start",
      },
    });
  };

  const toggleSelectCoach = (id) => {
    setSelectedCoachIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedCoachIds.length === filteredCoaches.length) {
      setSelectedCoachIds([]);
    } else {
      setSelectedCoachIds(filteredCoaches.map((c) => c._id));
    }
  };

  const handleBulkApprove = async () => {
    if (selectedCoachIds.length === 0) return;
    const result = await Swal.fire({
      title: "Approve Selected?",
      text: `Approve ${selectedCoachIds.length} coaches?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "✅ Approve",
    });

    if (result.isConfirmed) {
      try {
        await Promise.all(
          selectedCoachIds.map((id) =>
            axios.patch(`/users/${id}/approveCoach`, {}, {
              headers: { Authorization: localStorage.getItem("token") },
            })
          )
        );
        Swal.fire("Success", "Selected coaches approved", "success");
        setCoaches((prev) => prev.filter((c) => !selectedCoachIds.includes(c._id)));
        setSelectedCoachIds([]);
      } catch {
        Swal.fire("Error", "Bulk approval failed", "error");
      }
    }
  };

  const handleBulkReject = async () => {
    if (selectedCoachIds.length === 0) return;
    const result = await Swal.fire({
      title: "Reject Selected?",
      text: `Reject ${selectedCoachIds.length} coaches?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "❌ Reject",
    });

    if (result.isConfirmed) {
      try {
        await Promise.all(
          selectedCoachIds.map((id) =>
            axios.delete(`/users/${id}/rejectCoach`, {
              headers: { Authorization: localStorage.getItem("token") },
            })
          )
        );
        Swal.fire("Done", "Selected coaches rejected", "info");
        setCoaches((prev) => prev.filter((c) => !selectedCoachIds.includes(c._id)));
        setSelectedCoachIds([]);
      } catch {
        Swal.fire("Error", "Bulk rejection failed", "error");
      }
    }
  };

  const filteredCoaches = coaches.filter(
    (coach) =>
      coach.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coach.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportData = filteredCoaches.map((c) => ({
    Name: c.name,
    Email: c.email,
    Contact: c.contact || "-",
    Requested: new Date(c.createdAt).toLocaleDateString(),
  }));

  return (
    <div className="container-fluid mt-4">
      <div className="row align-items-center mb-3">
        <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
          <h3 className="text-gradient-pending">Pending Coaches</h3>
          <p className="text-light small mb-0">
            Showing <strong>{filteredCoaches.length}</strong> pending coaches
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
              maxWidth: "220px",
              height: "32px",
              padding: "4px 10px",
              fontSize: "0.875rem",
              background: "white",
            }}
          />

          <CSVLink
            data={exportData}
            filename="pending_coaches.csv"
            className="btn btn-outline-warning btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
          >
            ⬇️ Export CSV
          </CSVLink>

          <button
            onClick={fetchCoaches}
            className="btn btn-outline-light btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
            title="Reload"
          >
            🔄 Refresh
          </button>

          {selectedCoachIds.length > 0 && (
            <>
              <button className="btn btn-success btn-sm" onClick={handleBulkApprove}>
                ✅ Approve Selected
              </button>
              <button className="btn btn-danger btn-sm ms-2" onClick={handleBulkReject}>
                ❌ Reject Selected
              </button>
            </>
          )}
        </div>
      </div>

      {loading ? (
        <div className="text-white">Loading...</div>
      ) : filteredCoaches.length === 0 ? (
        <div className="text-center text-warning mt-4">
          <i className="bi bi-inbox fs-1 mb-2 d-block"></i>
          <p className="fs-5">You're all caught up – no pending coaches! 🎉</p>
        </div>
      ) : (
        <div className="table-responsive" style={{ overflowX: "auto", minWidth: "1000px" }}>
          <table className="table table-dark table-striped table-hover table-bordered align-middle">
            <thead className="table-dark text-warning">
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={
                      selectedCoachIds.length === filteredCoaches.length &&
                      filteredCoaches.length > 0
                    }
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="text-warning">Name</th>
                <th className="text-warning">Email</th>
                <th className="text-warning">Contact</th>
                <th className="text-warning">Requested</th>
                <th className="text-warning">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoaches.map((coach) => (
                <tr key={coach._id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedCoachIds.includes(coach._id)}
                      onChange={() => toggleSelectCoach(coach._id)}
                    />
                  </td>
                  <td>{coach.name}</td>
                  <td>{coach.email}</td>
                  <td>{coach.contact || "-"}</td>
                  <td>{new Date(coach.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-warning me-2"
                      onClick={() => handleView(coach)}
                    >
                      👁️ View
                    </button>
                    <button
                      className="btn btn-success btn-sm me-2"
                      onClick={() => handleApprove(coach._id)}
                    >
                      ✅ Approve
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleReject(coach._id)}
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
        ⬇ Exported file includes only visible (filtered) pending coaches.
      </div>
    </div>
  );
}
