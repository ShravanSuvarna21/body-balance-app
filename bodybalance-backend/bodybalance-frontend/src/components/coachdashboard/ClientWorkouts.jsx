import { useEffect, useState } from "react";
import axios from "../Axios";

export default function ClientWorkouts({ clientId }) {
  const [workouts, setWorkouts] = useState([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("today");

  useEffect(() => {
    if (!clientId) return;

    const fetchWorkouts = async () => {
      try {
        const response = await axios.get(`/coach/client/${clientId}/workouts`, {
          headers: { Authorization: localStorage.getItem("token") },
        });
        setWorkouts(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load workouts.");
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, [clientId]);

  useEffect(() => {
    applyFilter();
  }, [filter, workouts]);

  const applyFilter = () => {
    const today = new Date();
    const filtered = workouts.filter((workout) => {
      const workoutDate = new Date(workout.date);
      const diffTime = today - workoutDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);

      if (filter === "today") {
        return workoutDate.toDateString() === today.toDateString();
      } else if (filter === "yesterday") {
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        return workoutDate.toDateString() === yesterday.toDateString();
      } else if (filter === "7days") {
        return diffDays < 7;
      } else {
        return true;
      }
    });

    setFilteredWorkouts(filtered);
  };

  if (loading) return <p className="text-primary text-center">Loading workouts...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <div className="timeline-container">
      <div className="filter-dropdown mb-4">
        <select
          className="form-select form-select-sm filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="7days">Last 7 Days</option>
          <option value="all">All</option>
        </select>
      </div>

      {filteredWorkouts.length === 0 ? (
        <p className="text-muted text-center">No workouts found for selected filter.</p>
      ) : (
        filteredWorkouts.map((workout) => (
          <div key={workout._id} className="timeline-card">
            <h6>📅 {new Date(workout.date).toLocaleDateString("en-GB")}</h6>

            {workout.exercises.map((ex, idx) => (
              <div key={idx} className="exercise-row">
                <span>{ex.name}</span>
                <span>
                  {ex.sets}×{ex.reps} {ex.duration && `(${ex.duration})`}
                </span>
              </div>
            ))}
            {/* ✅ Display client-submitted status and feedback */}
            <div className="timeline-feedback mt-2">
              <p>
                <strong>Client Status:</strong>{" "}
                <span className={`badge ${workout.status === "Completed" ? "bg-success" : "bg-warning text-dark"}`}>
                  {workout.status || "Not Submitted"}
                </span>
              </p>
              {workout.feedback && (
                <p>
                  <strong>Client Feedback:</strong> <em>{workout.feedback}</em>
                </p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
