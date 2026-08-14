import { useEffect, useState } from 'react';
import { normalizeCollectionResponse } from './apiClient';

const usersApiUrl = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
  : 'http://localhost:8000/api/users/';

function Users() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(usersApiUrl);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();
        const normalized = normalizeCollectionResponse(payload);

        setState({ loading: false, error: '', data: normalized.items });
        setMeta(normalized.pagination);
      } catch (error) {
        setState({
          loading: false,
          error: error instanceof Error ? error.message : 'Unable to load users',
          data: [],
        });
      }
    }

    loadUsers();
  }, []);

  if (state.loading) return <p className="status">Loading users...</p>;
  if (state.error) return <p className="status error">{state.error}</p>;

  return (
    <section>
      <h2>Users</h2>
      {meta?.page && <p className="meta">Page {meta.page} of {meta.totalPages ?? '?'}</p>}
      <div className="table-wrap">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Fitness Level</th>
              <th>Weekly Goal (mins)</th>
            </tr>
          </thead>
          <tbody>
            {state.data.map((user) => (
              <tr key={user._id ?? user.id ?? user.email}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.fitnessLevel}</td>
                <td>{user.weeklyGoalMinutes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Users;
