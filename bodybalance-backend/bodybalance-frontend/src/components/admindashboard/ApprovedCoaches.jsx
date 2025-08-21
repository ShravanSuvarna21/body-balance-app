import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchAllUsers } from "../../slices/UserListSlice";
import { CSVLink } from "react-csv";
import "bootstrap-icons/font/bootstrap-icons.css";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export default function ApprovedCoaches() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.userList);
  const [searchTerm, setSearchTerm] = useState("");
  const MySwal = withReactContent(Swal);

  // Show toast on initial load
  useEffect(() => {
    dispatch(fetchAllUsers()).then(() => {
      MySwal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Approved coach list loaded!",
        showConfirmButton: false,
        timer: 2000,
        timerProgressBar: true,
      });
    });
  }, [dispatch]);

  // Show loading or error
  if (loading || users === null) {
    return <p className="text-white">Loading...</p>;
  }

  if (error) {
    return <p className="text-danger">{error}</p>;
  }

  // Filter approved coaches
  const filteredCoaches = users
    .filter((user) => user.role === "coach" && user.isApproved)
    .filter((coach) =>
      coach.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coach.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // View coach profile popup
  const handleViewCoach = (coach) => {
    MySwal.fire({
      title: `<strong>${coach.name}'s Profile</strong>`,
      html: `
        <p><strong>Email:</strong> ${coach.email}</p>
        <p><strong>Contact:</strong> ${coach.contact || "-"}</p>
        <p><strong>Status:</strong> ✅ Approved</p>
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
      {/* Top Heading */}
      <div className="row align-items-center mb-3">
        <div className="col-lg-6 col-md-12 mb-2 mb-lg-0">
        <h3 className="text-gradient-coach">Approved Coaches</h3>
          <p className="text-light small mb-0">
            Showing <strong>{filteredCoaches.length}</strong> coaches
          </p>
        </div>

        {/* Search + Export */}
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
            data={filteredCoaches}
            filename="approved_coaches.csv"
            className="btn btn-outline-success btn-sm"
            style={{ height: "32px", lineHeight: "18px" }}
          >
            ⬇️ Export CSV
          </CSVLink>
        </div>
      </div>

      {/* Table Section */}
      {filteredCoaches.length === 0 ? (
        <p className="text-warning">No approved coaches found.</p>
      ) : (
        <div className="table-responsive" style={{ overflowX: "auto", minWidth: "900px" }}>
          <table className="table table-dark table-striped table-hover table-bordered align-middle">
            <thead className="table-dark text-dark-green ">
              <tr>
                <th className="text-dark-green">Name</th>
                <th className="text-dark-green">Email</th>
                <th className="text-dark-green">Approved</th>
                <th className="text-dark-green">Contact</th>
                <th className="text-dark-green">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoaches.map((coach) => (
                <tr key={coach._id}>
                  <td>{coach.name}</td>
                  <td>{coach.email}</td>
                  <td>
                    <i
                      className="bi bi-check-circle-fill text-success fs-6"
                      title="Approved"
                    ></i>
                  </td>
                  <td>{coach.contact || "-"}</td>
                  
                  <td>
                    <button
                      className="btn btn-sm	btn-outline-success -info"
                      onClick={() => handleViewCoach(coach)}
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

      {/* Footer Note */}
      <div className="text-end mt-2 text-muted small">
        ⬇ Exported file includes only visible (filtered) coaches.
      </div>
    </div>
  );
}
