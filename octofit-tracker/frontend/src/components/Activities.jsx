import { useEffect, useState } from 'react';
import { normalizeCollectionResponse } from './apiClient';

const activitiesApiUrl = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
  : 'http://localhost:8000/api/activities/';

function Activities() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });

  useEffect(() => {
    async function loadActivities() {
      try {
        const response = await fetch(activitiesApiUrl);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();
        const normalized = normalizeCollectionResponse(payload);
        setState({ loading: false, error: '', data: normalized.items });
      } catch (error) {
        setState({
          loading: false,
          error: error instanceof Error ? error.message : 'Unable to load activities',
          data: [],
        });
      }
    }

    loadActivities();
  }, []);

  if (state.loading) return <p className="status">Loading activities...</p>;
  if (state.error) return <p className="status error">{state.error}</p>;

  return (
    <section>
      <h2>Activities</h2>
      <div className="table-wrap">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>User</th>
              <th>Team</th>
              <th>Type</th>
              <th>Duration</th>
              <th>Calories</th>
            </tr>
          </thead>
          <tbody>
            {state.data.map((activity) => (
              <tr key={activity._id ?? activity.id}>
                <td>{activity.user?.name ?? 'N/A'}</td>
                <td>{activity.team?.name ?? 'N/A'}</td>
                <td>{activity.activityType}</td>
                <td>{activity.durationMinutes} min</td>
                <td>{activity.caloriesBurned}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Activities;
