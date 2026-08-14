import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities';
import { getApiBaseUrl } from './components/apiClient';
import Leaderboard from './components/Leaderboard';
import Teams from './components/Teams';
import Users from './components/Users';
import Workouts from './components/Workouts';
import './App.css';

function App() {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  const apiBaseUrl = getApiBaseUrl();

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">OctoFit Tracker</p>
        <h1>Presentation Tier Dashboard</h1>
        <p className="subtitle">
          API endpoint pattern: {'https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/'}
        </p>
        <p className="subtitle">
          Active API base URL: <code>{apiBaseUrl}</code>
        </p>
        {!codespaceName && (
          <div className="notice" role="status">
            <strong>Setup note:</strong> Define VITE_CODESPACE_NAME in .env.local when running in Codespaces.
            Local fallback is active at http://localhost:8000/api.
          </div>
        )}
        <pre className="env-example">VITE_CODESPACE_NAME=your-codespace-name</pre>
      </header>

      <nav className="tabs" aria-label="Primary navigation">
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/teams">Teams</NavLink>
        <NavLink to="/activities">Activities</NavLink>
        <NavLink to="/leaderboard">Leaderboard</NavLink>
        <NavLink to="/workouts">Workouts</NavLink>
      </nav>

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/users" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
