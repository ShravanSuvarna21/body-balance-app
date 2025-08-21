import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchClientWorkouts } from "../../slices/ClientWorkoutSlice";
import { updateClientWorkoutStatus } from "../../slices/ClientWorkoutStatusSlice";
import "bootstrap/dist/css/bootstrap.min.css";

export default function MyWorkouts() {
  const dispatch = useDispatch();
  const { workouts, loading, error } = useSelector(
    (state) => state.clientWorkouts
  );

  const [filter, setFilter] = useState("today");
  const [currentPage, setCurrentPage] = useState(1);
  const workoutsPerPage = 3;

  useEffect(() => {
    dispatch(fetchClientWorkouts());
  }, [dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const filterWorkouts = (workouts) => {
    const now = new Date();
    return workouts.filter((workout) => {
      const workoutDate = new Date(workout.date);
      if (filter === "today") {
        return workoutDate.toDateString() === now.toDateString();
      } else if (filter === "yesterday") {
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        return workoutDate.toDateString() === yesterday.toDateString();
      } else if (filter === "last7") {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(now.getDate() - 6);
        return workoutDate >= sevenDaysAgo && workoutDate <= now;
      }
      return true; // all workouts
    });
  };

  const filteredWorkouts = workouts ? filterWorkouts(workouts) : [];

  const indexOfLastWorkout = currentPage * workoutsPerPage;
  const indexOfFirstWorkout = indexOfLastWorkout - workoutsPerPage;
  const currentWorkouts =
    filter === "all"
      ? filteredWorkouts.slice(indexOfFirstWorkout, indexOfLastWorkout)
      : filteredWorkouts;

  const totalPages = Math.ceil(filteredWorkouts.length / workoutsPerPage);

  if (loading)
    return (
      <div className="text-center mt-5 text-white">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2">Loading workouts...</p>
      </div>
    );

  if (error)
    return <p className="text-danger text-center mt-4">Error: {error}</p>;

  if (!filteredWorkouts || filteredWorkouts.length === 0)
    return (
      <div className="container mt-4 text-center">
        <div className="d-flex justify-content-end mb-3">
          <select
            className="form-select w-auto bg-dark text-light"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="today">Today's Workouts</option>
            <option value="yesterday">Yesterday's Workouts</option>
            <option value="last7">Last 7 Days</option>
            <option value="all">All Workouts</option>
          </select>
        </div>
        <h4 className="text-warning">
          {filter === "today"
            ? "No workouts assigned for today."
            : filter === "yesterday"
            ? "No workouts assigned for yesterday."
            : filter === "last7"
            ? "No workouts in the last 7 days."
            : "No workouts assigned yet."}
        </h4>
      </div>
    );

  return (
    <div className="container mt-4">
      <div className="workout-heading-container">
        <h2 className="workout-heading">🏋️ Workout Overview</h2>
      </div>

      <div className="d-flex justify-content-end mb-3">
        <select
          className="form-select w-auto bg-dark text-light"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="today">Today's Workouts</option>
          <option value="yesterday">Yesterday's Workouts</option>
          <option value="last7">Last 7 Days</option>
          <option value="all">All Workouts</option>
        </select>
      </div>

      {(filter === "last7" || filter === "all" || filter === "yesterday") ? (
        <>
          <div
            className="d-flex flex-row overflow-auto gap-3 py-2"
            style={{ whiteSpace: "nowrap" }}
          >
            {(filter === "all" ? currentWorkouts : filteredWorkouts).map(
              (workout, index) => (
                <WorkoutCard key={index} workout={workout} horizontal />
              )
            )}
          </div>

          {filter === "all" && totalPages > 1 && (
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-outline-light me-2"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>
              <span className="text-light align-self-center">
                Page {currentPage} of {totalPages}
              </span>
              <button
                className="btn btn-outline-light ms-2"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div>
          {currentWorkouts.map((workout, index) => (
            <WorkoutCard key={index} workout={workout} />
          ))}
        </div>
      )}
    </div>
  );
}

function WorkoutCard({ workout, horizontal = false }) {
  const dispatch = useDispatch();

  // Assume workout.status is the saved status, e.g. "completed", "skipped", "pending", or empty if never submitted
  // So submitted means workout.status is set and not "pending"
  const isAlreadySubmitted = workout.status && workout.status !== "pending";

  const [status, setStatus] = useState(workout.status || "");
  const [feedback, setFeedback] = useState(workout.feedback || "");
  const [submitted, setSubmitted] = useState(isAlreadySubmitted);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!status) {
      setError("Please select a status.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await dispatch(
        updateClientWorkoutStatus({
          workoutId: workout._id,
          status,
          feedback,
        })
      ).unwrap();
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Failed to submit. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`card text-light shadow-lg border-0 mb-4 ${
        horizontal ? "me-3" : "w-100"
      }`}
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        borderRadius: "16px",
        minWidth: horizontal ? "300px" : "unset",
        flex: horizontal ? "0 0 auto" : "unset",
      }}
    >
      <div className="card-body">
        <h4 className="card-title text-warning fw-semibold mb-3">
          {workout.title || "Workout"}
        </h4>
        <p className="mb-2">
          <strong>Date:</strong>{" "}
          {new Date(workout.date).toLocaleDateString("en-IN")}
        </p>

        <div className="mb-2">
          <strong>Exercises:</strong>
          {Array.isArray(workout.exercises) && workout.exercises.length > 0 ? (
            <ul className="mt-2" style={{ paddingLeft: "1.2rem" }}>
              {workout.exercises.map((exercise, idx) => (
                <li key={idx} className="mb-1">
                  <span style={{ fontWeight: "500" }}>{exercise.name}:</span>{" "}
                  {exercise.sets} sets × {exercise.reps} reps
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-light">No exercises provided.</p>
          )}
        </div>

        {workout.notes && (
          <p className="mt-2">
            <strong>Notes:</strong> {workout.notes}
          </p>
        )}

        <hr />

        {!submitted ? (
          <>
            <label className="form-label">Workout Status</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Select status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="skipped">Skipped</option>
            </select>

            <label className="form-label mt-2">Feedback (optional)</label>
            <textarea
              className="form-control"
              rows="2"
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            ></textarea>

            {error && <p className="text-danger mt-2">{error}</p>}

            <button
              className="btn btn-warning mt-3"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : "Submit"}
            </button>
          </>
        ) : (
          <p className="text-success mt-3">
            Thanks! Your update has been submitted ✅
          </p>
        )}
      </div>
    </div>
  );
}
