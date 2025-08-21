import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createWorkout, resetWorkoutState } from "../../slices/WorkoutSlice";
import { fetchAssignedClients } from "../../slices/AssignedClientsSlice";
import Swal from "sweetalert2";

export default function CreateWorkout() {
  const dispatch = useDispatch();

  const assignedClients = useSelector((state) => state.assignedClients?.clients || []);
  const { loading, error, success } = useSelector((state) => state.workouts);
  const { _id: coachId } = useSelector((state) => state.user.account || {});

  const [formData, setFormData] = useState({
    clientId: "",
    date: "",
    exercises: [{ name: "", sets: "", reps: "", duration: "" }],
    notes: "",
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    dispatch(fetchAssignedClients());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      Swal.fire("✅ Success", success, "success");
      dispatch(resetWorkoutState());
      setFormData({
        clientId: "",
        date: "",
        exercises: [{ name: "", sets: "", reps: "", duration: "" }],
        notes: "",
      });
      setFormErrors({});
    }
    if (error) {
      Swal.fire("❌ Error", error, "error");
      dispatch(resetWorkoutState());
    }
  }, [success, error, dispatch]);

  const validate = () => {
    const errors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!formData.clientId) errors.clientId = "Client is required.";
    if (!formData.date) {
      errors.date = "Workout date is required.";
    } else if (new Date(formData.date) < today) {
      errors.date = "Date cannot be in the past.";
    }

    formData.exercises.forEach((exercise, index) => {
      const exerciseErrors = {};
      if (!exercise.name || exercise.name.trim().length < 2) {
        exerciseErrors.name = "Exercise name is required and must be at least 2 characters.";
      }
      if (exercise.sets && isNaN(exercise.sets)) {
        exerciseErrors.sets = "Sets must be a number.";
      }
      if (exercise.reps && isNaN(exercise.reps)) {
        exerciseErrors.reps = "Reps must be a number.";
      }
      if (exercise.duration && !/^\d+\s?(sec|secs|seconds|min|mins|minutes|hr|hrs|hours)$/i.test(exercise.duration)) {
        exerciseErrors.duration = 'Invalid format. Use like "30 sec" or "1 min".';
      }
      if (Object.keys(exerciseErrors).length > 0) {
        if (!errors.exercises) errors.exercises = {};
        errors.exercises[index] = exerciseErrors;
      }
    });

    return errors;
  };

  const handleExerciseChange = (index, field, value) => {
    const updated = [...formData.exercises];
    updated[index][field] = value;
    setFormData({ ...formData, exercises: updated });
  };

  const addExercise = () => {
    setFormData({
      ...formData,
      exercises: [...formData.exercises, { name: "", sets: "", reps: "", duration: "" }],
    });
  };

  const removeExercise = (index) => {
    const updated = formData.exercises.filter((_, i) => i !== index);
    setFormData({ ...formData, exercises: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    setFormErrors(errors);

    if (Object.keys(errors).length > 0) return;

    const formattedExercises = formData.exercises.map((ex) => ({
      ...ex,
      sets: ex.sets !== "" ? Number(ex.sets) : undefined,
      reps: ex.reps !== "" ? Number(ex.reps) : undefined,
    }));

    dispatch(
      createWorkout({
        ...formData,
        coachId,
        exercises: formattedExercises,
      })
    );
  };

  return (
    <div>
    <div className="shadow rounded-4 p-4 create-workout-container">

        {/* Top container for title */}
 <div className="rounded-top p-4 text-center create-workout-title">


          💪 <strong>Create Workout</strong>
        </div>

        {/* Form container */}
        <div className="p-4">
          <form onSubmit={handleSubmit} noValidate>
            {/* Select Client */}
           <div className="mb-3">
  <label className="form-label text-white-50 fw-semibold">Select Client</label>
  <select
    id="client-select"
    className={`form-select form-select-sm shadow-sm ${formErrors.clientId ? "is-invalid" : ""}`}
    value={formData.clientId}
    onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
    style={{ transition: "box-shadow 0.3s ease" }}
  >
    <option value="">-- Choose --</option>
    {assignedClients.map((client) => (
      <option key={client._id} value={client._id}>
        {client.name} ({client.email})
      </option>
    ))}
  </select>
  {formErrors.clientId && <div className="invalid-feedback">{formErrors.clientId}</div>}
</div>

            {/* Workout Date */}
<div className="mb-3">
  <label htmlFor="workout-date" className="form-label text-white-50 fw-semibold">Workout Date</label>
  <input
    id="workout-date"
    type="date"
    className={`form-control form-control-sm shadow-sm ${formErrors.date ? "is-invalid" : ""}`}
    value={formData.date}
    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
    style={{ transition: "box-shadow 0.3s ease" }}
  />
  {formErrors.date && <div className="invalid-feedback">{formErrors.date}</div>}
</div>


            {/* Exercises */}
            <fieldset className="border rounded-3 p-3 mb-4   ">
              <legend className=" text-secondary fs-5 mb-3 ">📝 Exercises</legend>
              {formData.exercises.map((exercise, index) => {
                const exErr = formErrors.exercises?.[index] || {};
                return (
                  <div key={index} className="d-flex flex-wrap gap-2 mb-3 align-items-center ">
                    <input
                      type="text"
                      placeholder="Name"
                      
                      value={exercise.name}
                      onChange={(e) => handleExerciseChange(index, "name", e.target.value)}
                      className={`form-control form-control-sm shadow-sm white-placeholder ${exErr.name ? "is-invalid" : ""}`}
                      style={{ flex: "1 1 40%", transition: "box-shadow 0.3s ease",color: "white" }}
                    />
                    <input
                      type="number"
                      placeholder="Sets"
                      value={exercise.sets}
                      onChange={(e) => handleExerciseChange(index, "sets", e.target.value)}
                      className={`form-control form-control-sm shadow-sm white-placeholder ${exErr.sets ? "is-invalid" : ""}`}
                      style={{ flex: "1 1 15%", transition: "box-shadow 0.3s ease" , color: "white" }}
                    />
                    <input
                      type="number"
                      placeholder="Reps"
                      value={exercise.reps}
                      onChange={(e) => handleExerciseChange(index, "reps", e.target.value)}
                      className={`form-control form-control-sm shadow-sm white-placeholder${exErr.reps ? "is-invalid" : ""}`}
                      style={{ flex: "1 1 15%", transition: "box-shadow 0.3s ease",color: "white" }}
                    />
                    <input
                      type="text"
                      placeholder="Duration (e.g. 30 sec)"
                      value={exercise.duration}
                      onChange={(e) => handleExerciseChange(index, "duration", e.target.value)}
                      className={`form-control form-control-sm shadow-sm white-placeholder${exErr.duration ? "is-invalid" : ""}`}
                      style={{ flex: "1 1 25%", transition: "box-shadow 0.3s ease",color: "white" }}
                    />
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => removeExercise(index)}
                        className="btn btn-outline-danger btn-sm"
                        title="Remove Exercise"
                        style={{ flex: "0 0 auto", height: "32px" }}
                      >
                        ❌
                      </button>
                    )}
                  </div>
                );
              })}

              <button type="button" className="btn btn-outline-primary btn-sm" onClick={addExercise}>
                ➕ Add Exercise
              </button>
            </fieldset>

            {/* Additional Notes */}
   <div className="mb-4">
  <label htmlFor="notes" className="form-label text-white-50 fw-semibold">Additional Notes</label>
  <textarea
    id="notes"
    rows={3}
    placeholder="Optional notes or instructions..."
    value={formData.notes}
    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
    className="form-control form-control-sm shadow-sm white-placeholder"
    style={{ transition: "box-shadow 0.3s ease" }}
  ></textarea>
</div>


            {/* Submit Button */}
            <div className="text-center">
              <button type="submit" disabled={loading} className="btn btn-success px-5 fw-semibold">
                {loading ? "Creating..." : "Create Workout"}
              </button>
            </div>
          </form>
        </div>
      </div>

     
    </div>
  );
}
