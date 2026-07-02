
import React, { useState } from "react";
import { signUp } from "../lib/authClient";


const RegisterForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Simple client-side validation
  const validate = () => {
    if (!name.trim()) return "Name is required";
    if (!email.trim()) return "Email is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (password !== confirmPassword) return "Passwords do not match";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }
    setLoading(true);
    try {
      const result = await signUp.email({
        name,
        email,
        password,
        callbackURL: "/dashboard"
      });
      if (result?.data && result.data.token && result.data.user) {
        window.location.href = "/dashboard";
      } else if (result && result.error) {
        setError(result.error.message || "Registration failed");
      } else {
        setError("Registration failed. Please try again.");
      }
    } catch (err: any) {
      setError(err?.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col min-w-96">
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form className="fieldset" onSubmit={handleSubmit}>
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                disabled={loading}
              />
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                disabled={loading}
              />
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <label className="label">Confirm Password</label>
              <input
                type="password"
                className="input"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />
              {error && <div className="alert alert-error mt-2">{error}</div>}
              {success && <div className="alert alert-success mt-2">{success}</div>}
              <button className="btn btn-primary mt-4" type="submit" disabled={loading}>
                {loading ? "Registering..." : "Register"}
              </button>
              <div className="divider">OR</div>
              <div className="flex justify-center">
                <a className="link link-hover" href="/">Sign in here</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;
