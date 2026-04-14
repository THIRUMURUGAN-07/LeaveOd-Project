import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
    department: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await register(formData);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="auth-layout">
      <AuthForm
        title="Create Account"
        subtitle="Sign up as a student, staff member, or HOD."
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Register"
        error={error}
        loading={loading}
        showExtraFields
      />
      <p className="switch-text">
        Already registered? <Link to="/login">Login here</Link>
      </p>
    </main>
  );
}

export default RegisterPage;
