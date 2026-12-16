const STATUS_OPTIONS = ["Applied", "OA", "Interview", "Offer", "Rejected"];

export default function ApplicationCard({ app, onStatusChange, onDelete }) {
  const formattedDate = new Date(app.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="card app-card">
      <div className="app-card-header">
        <div>
          <h3>{app.company}</h3>
          <p className="app-role">{app.role}</p>
        </div>

        <select
          aria-label={`Status for ${app.company}`}
          className={`status-badge status-${app.status.toLowerCase()}`}
          value={app.status}
          onChange={(e) => onStatusChange(app._id, e.target.value)}
        >
          {STATUS_OPTIONS.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      <div className="app-meta">
        <span>💰 {app.stipend || "Not specified"}</span>
        <span>📅 Added {formattedDate}</span>
      </div>

      {app.notes && <p className="app-notes">{app.notes}</p>}

      <div className="app-card-footer">
        <button
          type="button"
          className="btn-delete"
          onClick={() => onDelete(app._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}