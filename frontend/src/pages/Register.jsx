import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/register", form);
      const token = res.data?.token;
      const profileComplete = Boolean(res.data?.user?.profileComplete);
      if (token) {
        localStorage.setItem("token", token);
        navigate(profileComplete ? "/dashboard" : "/profile");
        return;
      }
      alert("Registered successfully. Login now.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4 py-12">
      <Card className="w-full max-w-md p-8 sm:p-10 shadow-card hover:shadow-card-hover">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h2 className="text-2xl font-display font-bold text-brand-text">Create Account</h2>
          <p className="text-brand-muted text-sm mt-1.5">Start your AI-powered health journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full Name"
            name="name"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            required
            minLength={6}
          />
          <Button variant="primary" size="lg" className="w-full" type="submit" loading={loading}>
            Create Account
          </Button>
        </form>

        <p className="text-center text-sm text-brand-muted mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-brand-primary font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
}
