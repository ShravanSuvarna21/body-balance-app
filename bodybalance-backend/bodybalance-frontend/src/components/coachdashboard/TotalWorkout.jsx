import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCoachWorkouts } from "../../slices/WorkoutListSlice";

export default function TotalWorkouts() {
  const dispatch = useDispatch();
  const { workouts, loading, error } = useSelector(
    (state) => state.coachWorkoutList
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const workoutsPerPage = 6;

  useEffect(() => {
    dispatch(fetchCoachWorkouts());
  }, [dispatch]);

  const getTotalDuration = (exercises = []) => {
    return exercises.reduce((sum, ex) => {
      const min = parseInt(ex.duration?.replace(/[^0-9]/g, "")) || 0;
      return sum + min;
    }, 0);
  };

  const filtered = workouts.filter((workout) =>
    workout.exercises?.some((ex) =>
      ex.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortOption === "newest") return new Date(b.date) - new Date(a.date);
    if (sortOption === "oldest") return new Date(a.date) - new Date(b.date);
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / workoutsPerPage);
  const indexOfLast = currentPage * workoutsPerPage;
  const indexOfFirst = indexOfLast - workoutsPerPage;
  const currentWorkouts = sorted.slice(indexOfFirst, indexOfLast);

  const totalExercises = workouts.reduce(
    (count, w) => count + (w.exercises?.length || 0),
    0
  );

  const allExerciseNames = workouts.flatMap((w) =>
    w.exercises?.map((ex) => ex.name)
  );
  const exerciseCounts = allExerciseNames.reduce((acc, name) => {
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {});
  const mostFrequentExercise = Object.entries(exerciseCounts).sort(
    (a, b) => b[1] - a[1]
  )[0]?.[0];

  if (loading) return <p className="text-info">Loading workouts...</p>;

if (workouts.length === 0) {
  return (
    <div className="container text-center py-5">
      <h4 className="text-light">😕 No workouts have been created yet.</h4>
      <p className="text-secondary">Start by assigning a workout to a client.</p>
    </div>
  );
}
  return (
    <div className="container-fluid px-3 px-md-5 py-4">
      <div className="container-lg">
        <h3
          className="text-center mb-4"
          style={{
            background: "linear-gradient(to right, #a855f7, #6366f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "700",
            fontSize: "1.75rem",
          }}
        >
          🧾 Workout Summary: {workouts.length} Sessions
        </h3>

       <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
  <input
    type="text"
    className="form-control shadow-sm flex-grow-1"
    style={{
      minWidth: "250px",
      backgroundColor: "#1e293b",
      color: "#f8fafc",
      border: "1px solid #3b82f6",
      fontWeight: "500",
    }}
    placeholder="🔍 Search by exercise..."
    value={searchTerm}
    onChange={(e) => {
      setSearchTerm(e.target.value);
      setCurrentPage(1);
    }}
  />
  <select
    className="form-select shadow-sm"
    style={{
      minWidth: "200px",
      backgroundColor: "#1e293b",
      color: "#f8fafc",
      border: "1px solid #3b82f6",
      fontWeight: "500",
    }}
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
  >
    <option value="newest">📅 Newest First</option>
    <option value="oldest">📅 Oldest First</option>
  </select>
</div>

          

        <div className="row justify-content-center">
          <div className="col-lg-12">
            <div
              className="p-4 rounded mb-4 text-white shadow"
              style={{
                background: "linear-gradient(to right, #0f172a, #1e293b)",
                border: "1px solid #4b5563",
              }}
            >
              <div className="row text-center">
                <div className="col-md-6 mb-2 ">
                  📈 <strong>Total Exercises:</strong> {totalExercises}
                </div>
                <div className="col-md-6">
                  🏅 <strong>Most Frequent Exercise:</strong>{" "}
                  {mostFrequentExercise || "N/A"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
  className="d-flex flex-wrap justify-content-center gap-4"
  style={{
    minHeight: "300px",
  }}
>
          {currentWorkouts.length > 0 ? (
            currentWorkouts.map((workout) => (
         <div
  key={workout._id}
  style={{
    flex: "1 1 300px",
    maxWidth: "350px",
    minWidth: "280px",
  }}
>
                <div
                  className="card text-white shadow w-100"
               style={{
  background: "linear-gradient(to bottom, #3b82f6, #9333ea)",
  border: "1px solid #6b7280",
  minHeight: "100%", // ensure height matches
}}
                >
                  <div className="card-body">
                    <p className="mb-2">
                      🗓️ <strong>Date:</strong>{" "}
                      {new Date(workout.date).toLocaleDateString("en-GB")}
                    </p>
               {workout.client?.name && (
  <p className="mb-2">
    👤 <strong>Client:</strong> {workout.client.name}
  </p>
)}

                    <ul className="list-group list-group-flush mb-3">
                      {workout.exercises?.map((ex, idx) => (
                        <li
                          key={idx}
                          className="list-group-item bg-dark text-white d-flex justify-content-between"
                        >
                          <span>🏋️ {ex.name}</span>
                          <span className="text-info">
                            {ex.sets} × {ex.reps} ({ex.duration})
                          </span>
                        </li>
                      ))}
                    </ul>
                    {workout.notes && (
                      <div className="mt-2 p-2 bg-info text-dark rounded">
                        📝 <strong>Notes:</strong> {workout.notes}
                      </div>
                    )}
                    <p className="mt-3">
                      ⏱ <strong>Total Duration:</strong>{" "}
                      {getTotalDuration(workout.exercises)} min
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-light fs-5 fw-semibold">
              🚫 No workouts found.
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4 gap-2 flex-wrap">
            <button
              className="btn btn-outline-light"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  className={`btn ${
                    currentPage === pageNum
                      ? "btn-primary"
                      : "btn-outline-light"
                  }`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </button>
              )
            )}

            <button
              className="btn btn-outline-light"
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
