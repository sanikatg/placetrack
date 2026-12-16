import { useEffect, useState } from "react";
import axios from "axios";
import StatsBar from "./components/StatsBar";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationCard from "./components/ApplicationCard";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications";
const FILTERS = ["All", "Applied", "OA", "Interview", "Offer", "Rejected"];

export default function App() {
  const [applications, setApplications] = useState([]);
  const [allApps, setAllApps] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApplications = async (signal) => {
    try {
      setError("");
      const params = {};
      if (statusFilter !== "All") params.status = statusFilter;
      if (search.trim()) params.search = search.trim();

      const [filteredRes, allRes] = await Promise.all([
        axios.get(API_URL, { params, signal }),
        axios.get(API_URL, { signal }),
      ]);

      setApplications(filteredRes.data);
      setAllApps(allRes.data);
    } catch (err) {
      if (axios.isCancel(err)) return;
      const serverMsg = err.response?.data?.message;
      setError(
        serverMsg ||
          "Unable to connect to server. Make sure the backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetchApplications(controller.signal);
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [statusFilter, search]);

  const handleAdd = async (newApp) => {
    await axios.post(API_URL, newApp);
    await fetchApplications();
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.patch(`${API_URL}/${id}`, { status: newStatus });
      await fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchApplications();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete application.");
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>PlaceTrack</h1>
          <p>Internship & Placement Application Tracker</p>
        </div>
      </header>

      <main className="container">
        <StatsBar applications={allApps} />

        <div className="dashboard-grid">
          <aside>
            <ApplicationForm onAdd={handleAdd} />
          </aside>

          <section className="list-section">
            <div className="controls-bar">
              <input
                type="text"
                className="search-input"
                placeholder="Search by company or role..."
                value={search}
                maxLength={100}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="filter-pills">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`pill ${statusFilter === f ? "active" : ""}`}
                    onClick={() => setStatusFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {error && <div className="error-banner">{error}</div>}

            {loading ? (
              <p className="empty-state">Loading applications...</p>
            ) : applications.length === 0 ? (
              <div className="card empty-state">
                <h3>No applications found</h3>
                <p>
                  {search || statusFilter !== "All"
                    ? "Try clearing your search or switching filters."
                    : "Add your first internship or placement application on the left!"}
                </p>
              </div>
            ) : (
              <div className="cards-list">
                {applications.map((app) => (
                  <ApplicationCard
                    key={app._id}
                    app={app}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}