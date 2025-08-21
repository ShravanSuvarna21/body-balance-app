  // AssignedClients.jsx
  import { useEffect, useState } from "react";
  import { useDispatch, useSelector } from "react-redux";
  import { fetchAssignedClients } from "../../slices/AssignedClientsSlice";
  import ClientWorkouts from "./ClientWorkouts";

  export default function AssignedClients() {
    const dispatch = useDispatch();
    const { clients, loading, error } = useSelector((state) => state.assignedClients);
    const [expandedClientIds, setExpandedClientIds] = useState([]);

    useEffect(() => {
      dispatch(fetchAssignedClients());
    }, [dispatch]);

    const toggleClient = (id) => {
      setExpandedClientIds((prev) =>
        prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
      );
    };

    if (loading) return <p className="text-light">Loading assigned clients...</p>;
    if (error) return <p className="text-danger">{error}</p>;

    return (
      <div className="container-fluid px-3">
   <h2
  className="text-center fw-bold"
  style={{
    color: "#00DFA2",
    fontSize: "2rem",
    textShadow: "1px 1px 3px rgba(0,0,0,0.7)"
  }}
>
  💪 Clients You're Coaching
</h2>

        {clients.length === 0 ? (
          <p className="text-white">No clients assigned yet.</p>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
            {clients.map((client) => {
              const clientId = client._id || client.id;
              if (!clientId) {
                console.warn("🚫 Skipping client with missing ID:", client);
                return null;
              }

              return (
                <div key={clientId} className="col">
                  <div className="card assigned-client-card h-100 bg-dark text-white border border-secondary">
                    <div className="card-body">
                      <h5 className="card-title assigned-client-name text-info">{client.name}</h5>
                      <p className="card-text assigned-client-email">
                        <i className="bi bi-envelope"></i> {client.email}
                      </p>

                      <button
                        className="btn btn-sm btn-outline-info mt-2"
                        onClick={() => toggleClient(client._id)}
                      >
                        {expandedClientIds.includes(client._id) ? "Hide Workouts" : "Show Workouts"}
                      </button>

                      {client._id && expandedClientIds.includes(client._id) && (
                        <div className="mt-3">
                          <ClientWorkouts clientId={client._id} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }