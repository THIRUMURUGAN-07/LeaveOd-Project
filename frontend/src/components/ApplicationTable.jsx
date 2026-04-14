const uploadsUrl = import.meta.env.VITE_UPLOADS_URL || "http://localhost:5000";

function ApplicationTable({
  title,
  applications,
  showActions = false,
  onReview,
  activeRole,
}) {
  const getDisplayStatus = (application) => {
    if (activeRole === "staff") {
      return application.staffStatus;
    }

    return application.finalStatus;
  };

  const canReview = (application) => {
    if (activeRole === "staff") {
      return application.staffStatus === "Pending";
    }

    if (activeRole === "hod") {
      return application.staffStatus === "Approved" && application.hodStatus === "Pending";
    }

    return false;
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <h2>{title}</h2>
        <span className="count-pill">{applications.length} records</span>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Days</th>
              <th>Status</th>
              <th>Remarks</th>
              <th>Document</th>
              {showActions && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {applications.length === 0 && (
              <tr>
                <td colSpan={showActions ? 8 : 7} className="empty-state">
                  No applications found for this view.
                </td>
              </tr>
            )}

            {applications.map((application) => (
              <tr key={application._id}>
                <td>
                  <strong>{application.studentName}</strong>
                  <span>{application.student?.department || "Department N/A"}</span>
                </td>
                <td>{application.type}</td>
                <td>
                  <strong>{new Date(application.startDate).toLocaleDateString()}</strong>
                  <span>{new Date(application.endDate).toLocaleDateString()}</span>
                </td>
                <td>{application.numberOfDays}</td>
                <td>
                  <span className={`status-pill ${getDisplayStatus(application).toLowerCase()}`}>
                    {getDisplayStatus(application)}
                  </span>
                </td>
                <td>
                  <strong>{application.staffRemarks || application.hodRemarks || "No remarks"}</strong>
                  <span>
                    {application.hodRemarks && application.staffRemarks
                      ? `HOD: ${application.hodRemarks}`
                      : ""}
                  </span>
                </td>
                <td>
                  {application.documentUrl ? (
                    <a href={`${uploadsUrl}${application.documentUrl}`} target="_blank" rel="noreferrer">
                      View File
                    </a>
                  ) : (
                    "No file"
                  )}
                </td>
                {showActions && (
                  <td>
                    {canReview(application) ? (
                      <div className="action-stack">
                        <button type="button" className="approve-btn" onClick={() => onReview(application._id, "Approved")}>
                          Approve
                        </button>
                        <button type="button" className="reject-btn" onClick={() => onReview(application._id, "Rejected")}>
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="muted-inline">Read only</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ApplicationTable;
