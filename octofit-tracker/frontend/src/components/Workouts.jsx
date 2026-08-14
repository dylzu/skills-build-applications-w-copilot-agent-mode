import { useEffect, useState } from 'react';
import { normalizeCollectionResponse } from './apiClient';

const workoutsApiUrl = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`
  : 'http://localhost:8000/api/workouts/';

function Workouts() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch(workoutsApiUrl);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();
        const normalized = normalizeCollectionResponse(payload);
        setState({ loading: false, error: '', data: normalized.items });
      } catch (error) {
        setState({
          loading: false,
          error: error instanceof Error ? error.message : 'Unable to load workouts',
          data: [],
        });
      }
    }

    loadWorkouts();
  }, []);

  if (state.loading) return <p className="status">Loading workouts...</p>;
  if (state.error) return <p className="status error">{state.error}</p>;

  return (
    <section>
      <h2>Workouts</h2>
      <div className="cards">
        {state.data.map((workout) => (
          <article key={workout._id ?? workout.id} className="card p-3">
            <h3>{workout.title}</h3>
            <p><strong>Athlete:</strong> {workout.user?.name ?? 'N/A'}</p>
            <p><strong>Focus:</strong> {workout.focusArea}</p>
            <p><strong>Duration:</strong> {workout.durationMinutes} minutes</p>
            <ul>
              {(workout.exercises ?? []).map((exercise) => (
                <li key={exercise}>{exercise}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Workouts;
