import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationTable from "../components/ApplicationTable";
import FilterBar from "../components/FilterBar";
import StatCard from "../components/StatCard";

function DashboardPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState("Pending");
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const endpoint =
        user.role === "student" ? "/applications/mine" : `/applications?status=${status}`;
      const { data } = await api.get(endpoint);
      setApplications(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    if (user.role !== "hod") {
      return;
    }

    try {
      const { data } = await api.get("/applications/stats");
      setStats(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to load statistics");
    }
  };

  useEffect(() => {
    fetchApplications();
  }, [status, user.role]);

  useEffect(() => {
    fetchStats();
  }, [user.role]);

  const handleReview = async (id, reviewStatus) => {
    try {
      const route =
        user.role === "staff" ? `/applications/${id}/staff-review` : `/applications/${id}/hod-review`;
      await api.patch(route, { status: reviewStatus, remarks });
      setRemarks("");
      setMessage(`Application ${reviewStatus.toLowerCase()} successfully.`);
      fetchApplications();
      fetchStats();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update application");
    }
  };

  return (
    <main className="dashboard-layout">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>{user.name}</h1>
          <p>
            Signed in as <strong>{user.role.toUpperCase()}</strong> in {user.department || "General"} department.
          </p>
        </div>
        <div className="hero-meta">
          <span>{new Date().toLocaleDateString()}</span>
          <span className="role-chip">{user.email}</span>
        </div>
      </section>

      {user.role === "student" && <ApplicationForm onCreated={fetchApplications} />}

      {user.role === "hod" && stats && (
        <section className="stats-grid">
          <StatCard label="Total Requests" value={stats.total} />
          <StatCard label="Pending" value={stats.pending} tone="warning" />
          <StatCard label="Approved" value={stats.approved} tone="success" />
          <StatCard label="Rejected" value={stats.rejected} tone="danger" />
          <StatCard label="Leave Requests" value={stats.leaveCount} />
          <StatCard label="OD Requests" value={stats.odCount} />
        </section>
      )}

      {user.role !== "student" && (
        <section className="panel">
          <div className="section-heading">
            <h2>Review Controls</h2>
          </div>

          <FilterBar status={status} setStatus={setStatus} />

          <label>
            Common Remarks
            <textarea
              rows="3"
              value={remarks}
              onChange={(event) => setRemarks(event.target.value)}
              placeholder="Add remarks to use while approving or rejecting"
            />
          </label>
        </section>
      )}

      {message && <p className="helper-text">{message}</p>}
      {loading && <p className="helper-text">Loading applications...</p>}

      <ApplicationTable
        title={
          user.role === "student"
            ? "My Application History"
            : user.role === "staff"
              ? "Student Applications"
              : "Institution Approval Queue"
        }
        applications={applications}
        showActions={user.role !== "student"}
        onReview={handleReview}
        activeRole={user.role}
      />
    </main>
  );
}

export default DashboardPage;
