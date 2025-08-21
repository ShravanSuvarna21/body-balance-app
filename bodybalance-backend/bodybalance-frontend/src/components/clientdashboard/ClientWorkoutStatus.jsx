import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateClientWorkout, resetStatus } from '../../slices/ClientWorkoutUpdateSlice';
import { useEffect } from 'react';

export default function ClientWorkoutStatus({ workoutId, clientId }) {
  const dispatch = useDispatch();
  const { loading, success, error } = useSelector(state => state.clientWorkoutUpdate);

  const [status, setStatus] = useState('completed');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateClientWorkout({ workoutId, clientId, status, feedback }));
  };

  useEffect(() => {
    if (success || error) {
      setTimeout(() => {
        dispatch(resetStatus());
      }, 3000);
    }
  }, [success, error, dispatch]);

  return (
    <div className="card p-3">
      <form onSubmit={handleSubmit}>
        <label>Status:</label>
        <select value={status} onChange={e => setStatus(e.target.value)} className="form-select mb-2">
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="skipped">Skipped</option>
        </select>

        <label>Feedback (optional):</label>
        <textarea
          className="form-control mb-2"
          rows="3"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <button type="submit" className="btn btn-success" disabled={loading}>
          {loading ? 'Updating...' : 'Update Status'}
        </button>

        {success && <div className="alert alert-success mt-2">Workout updated!</div>}
        {error && <div className="alert alert-danger mt-2">{error}</div>}
      </form>
    </div>
  );
}
