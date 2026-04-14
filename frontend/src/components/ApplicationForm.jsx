import { useState } from "react";
import api from "../api/axios";

const initialState = {
  startDate: "",
  endDate: "",
  numberOfDays: 1,
  type: "Leave",
  reason: "",
  document: null,
};

function ApplicationForm({ onCreated }) {
  const [formData, setFormData] = useState(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      const payload = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) {
          payload.append(key, value);
        }
      });

      await api.post("/applications", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Application submitted successfully.");
      setFormData(initialState);
      onCreated();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to submit application");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Student Portal</p>
          <h2>Apply for Leave / OD</h2>
        </div>
      </div>

      <form className="form-grid two-columns" onSubmit={handleSubmit}>
        <label>
          Start Date
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required />
        </label>

        <label>
          End Date
          <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required />
        </label>

        <label>
          Number of Days
          <input
            type="number"
            min="1"
            name="numberOfDays"
            value={formData.numberOfDays}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Type
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="Leave">Leave</option>
            <option value="OD">OD</option>
          </select>
        </label>

        <label className="full-width">
          Reason / Details
          <textarea name="reason" value={formData.reason} onChange={handleChange} rows="4" required />
        </label>

        <label className="full-width">
          Document Upload
          <input type="file" name="document" accept=".pdf,.png,.jpg,.jpeg" onChange={handleChange} />
        </label>

        {message && <p className="helper-text full-width">{message}</p>}

        <button type="submit" className="solid-button" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </section>
  );
}

export default ApplicationForm;
