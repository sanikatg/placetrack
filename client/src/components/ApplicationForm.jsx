import { useState } from "react";

const INITIAL_FORM = {
  company: "",
  role: "",
  status: "Applied",
  stipend: "",
  notes: "",
};

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      setError("Company and Role are required.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await onAdd({
        ...form,
        stipend: form.stipend.trim() || "Not specified",
      });
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      <h2>Add Application</h2>
      {error && <p className="error-banner">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>
          Company *
          <input
            type="text"
            name="company"
            placeholder="e.g., Frigga Cloud Labs"
            value={form.company}
            onChange={handleChange}
            maxLength={100}
            required
          />
        </label>

        <label>
          Role / Position *
          <input
            type="text"
            name="role"
            placeholder="e.g., Software Developer Intern"
            value={form.role}
            onChange={handleChange}
            maxLength={100}
            required
          />
        </label>

        <div className="form-row">
          <label>
            Stage
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Applied">Applied</option>
              <option value="OA">OA</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
          </label>

          <label>
            Stipend / CTC
            <input
              type="text"
              name="stipend"
              placeholder="e.g., 40,000/mo"
              value={form.stipend}
              onChange={handleChange}
            />
          </label>
        </div>

        <label>
          Notes
          <textarea
            name="notes"
            rows="3"
            placeholder="Referral, assessment link, key dates..."
            value={form.notes}
            onChange={handleChange}
            maxLength={500}
          />
        </label>

        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : "+ Add Application"}
        </button>
      </form>
    </div>
  );
}