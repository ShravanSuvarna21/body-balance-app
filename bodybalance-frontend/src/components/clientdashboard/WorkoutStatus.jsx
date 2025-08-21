// import { useDispatch, useSelector } from "react-redux";
// import { useState } from "react";
// import { updateClientWorkoutStatus } from "../../slices/ClientWorkoutStatusSlice";

// export default function WorkoutCard({ workout, clientId, horizontal = false, onSubmitSuccess }) {
//   const dispatch = useDispatch();
//   const { loading } = useSelector((state) => state.clientWorkoutStatus); // fix selector to clientWorkoutStatus slice

//   const [status, setStatus] = useState("pending");
//   const [feedback, setFeedback] = useState("");
//   const [error, setError] = useState(null);
//   const [submitted, setSubmitted] = useState(false); // <-- new state to track submission

//   const handleSubmit = async () => {
//     setError(null);
//     try {
//       await dispatch(
//         updateClientWorkoutStatus({
//           workoutId: workout._id,
//           status,
//           feedback,
//         })
//       ).unwrap();

//       setSubmitted(true); // <-- mark as submitted to hide form
//       if (onSubmitSuccess) {
//         onSubmitSuccess(workout._id);
//       }
//     } catch (err) {
//       setError("Failed to submit update. Please try again.");
//     }
//   };

//   return (
//     <div
//       className={`card text-light shadow-lg border-0 mb-4 ${
//         horizontal ? "me-3" : "w-100"
//       }`}
//       style={{
//         background: "linear-gradient(135deg, #1e3c72, #2a5298)",
//         borderRadius: "16px",
//         minWidth: horizontal ? "300px" : "unset",
//         flex: horizontal ? "0 0 auto" : "unset",
//       }}
//     >
//       <div className="card-body">
//         <h4 className="card-title text-warning fw-semibold mb-3">
//           {workout.title || "Workout"}
//         </h4>
//         <p className="mb-2">
//           <strong>Date:</strong>{" "}
//           {new Date(workout.date).toLocaleDateString("en-IN")}
//         </p>
//         <div className="mb-2">
//           <strong>Exercises:</strong>
//           {Array.isArray(workout.exercises) && workout.exercises.length > 0 ? (
//             <ul className="mt-2" style={{ paddingLeft: "1.2rem" }}>
//               {workout.exercises.map((exercise, idx) => (
//                 <li key={idx} className="mb-1">
//                   <span style={{ fontWeight: "500" }}>{exercise.name}:</span>{" "}
//                   {exercise.sets} sets × {exercise.reps} reps
//                 </li>
//               ))}
//             </ul>
//           ) : (
//             <p className="text-light">No exercises provided.</p>
//           )}
//         </div>
//         {workout.notes && (
//           <p className="mt-2">
//             <strong>Notes:</strong> {workout.notes}
//           </p>
//         )}

//         {/* Hide feedback/status UI after submit */}
//         {!submitted && (
//           <div className="mt-3">
//             <div className="mb-2">
//               <label className="form-label">Status</label>
//               <select
//                 value={status}
//                 onChange={(e) => setStatus(e.target.value)}
//                 className="form-select form-select-sm"
//               >
//                 <option value="pending">Pending</option>
//                 <option value="completed">Completed</option>
//                 <option value="skipped">Skipped</option>
//               </select>
//             </div>
//             <div className="mb-2">
//               <label className="form-label">Feedback</label>
//               <textarea
//                 value={feedback}
//                 onChange={(e) => setFeedback(e.target.value)}
//                 rows="2"
//                 className="form-control form-control-sm"
//                 placeholder="Share your feedback..."
//               ></textarea>
//             </div>

//             {error && <p className="text-danger">{error}</p>}

//             <button
//               onClick={handleSubmit}
//               className="btn btn-sm btn-success"
//               disabled={loading}
//             >
//               {loading ? "Saving..." : "Submit Update"}
//             </button>
//           </div>
//         )}

//         {/* Optionally, show a success message after submit */}
//         {submitted && (
//           <p className="text-success mt-3">Update submitted successfully!</p>
//         )}
//       </div>
//     </div>
//   );
// }
