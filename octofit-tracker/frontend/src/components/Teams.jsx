import { useEffect, useState } from 'react';
import { normalizeCollectionResponse } from './apiClient';

const teamsApiUrl = import.meta.env.VITE_CODESPACE_NAME
  ? `https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
  : 'http://localhost:8000/api/teams/';

function Teams() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });

  useEffect(() => {
    async function loadTeams() {
      try {
        const response = await fetch(teamsApiUrl);
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();
        const normalized = normalizeCollectionResponse(payload);
        setState({ loading: false, error: '', data: normalized.items });
      } catch (error) {
        setState({
          loading: false,
          error: error instanceof Error ? error.message : 'Unable to load teams',
          data: [],
        });
      }
    }

    loadTeams();
  }, []);

  if (state.loading) return <p className="status">Loading teams...</p>;
  if (state.error) return <p className="status error">{state.error}</p>;

  return (
    <section>
      <h2>Teams</h2>
      <div className="cards">
        {state.data.map((team) => (
          <article key={team._id ?? team.id ?? team.name} className="card p-3">
            <h3>{team.name}</h3>
            <p><strong>City:</strong> {team.city}</p>
            <p><strong>Captain:</strong> {team.captain?.name ?? 'N/A'}</p>
            <p><strong>Members:</strong> {Array.isArray(team.members) ? team.members.length : 0}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Teams;
