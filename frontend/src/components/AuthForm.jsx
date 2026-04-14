function AuthForm({
  title,
  subtitle,
  formData,
  onChange,
  onSubmit,
  submitLabel,
  error,
  loading,
  showExtraFields = false,
}) {
  return (
    <section className="auth-card">
      <div className="auth-copy">
        <p className="eyebrow">{title}</p>
        <h1>{subtitle}</h1>
      </div>

      <form className="form-grid" onSubmit={onSubmit}>
        {showExtraFields && (
          <label>
            Full Name
            <input name="name" value={formData.name} onChange={onChange} placeholder="Enter full name" required />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="student@college.edu"
            required
          />
        </label>

        {showExtraFields && (
          <>
            <label>
              Role
              <select name="role" value={formData.role} onChange={onChange} required>
                <option value="student">Student</option>
                <option value="staff">Staff</option>
                <option value="hod">HOD</option>
              </select>
            </label>

            <label>
              Department
              <input
                name="department"
                value={formData.department}
                onChange={onChange}
                placeholder="CSE"
              />
            </label>
          </>
        )}

        <label>
          Password
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onChange}
            placeholder="Minimum 6 characters"
            required
          />
        </label>

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="solid-button wide-button" disabled={loading}>
          {loading ? "Please wait..." : submitLabel}
        </button>
      </form>
    </section>
  );
}

export default AuthForm;
