import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
    const result = await login(formData);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message);
    }
  };

  return (
    <main className="auth-layout">
      <AuthForm
        title="Welcome Back"
        subtitle="Login to continue managing leave and OD requests."
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        submitLabel="Login"
        error={error}
        loading={loading}
      />
      <p className="switch-text">
        New user? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}

export default LoginPage;
