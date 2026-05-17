import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

function Select({ label, options, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={props?.id || props?.name} className="text-sm font-medium text-brand-text-secondary">
          {label}
        </label>
      )}
      <select
        {...props}
        className="input-field"
      >
        <option value="" className="bg-brand-surface">Select {label?.toLowerCase() || "option"}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-brand-surface">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section>
      <h2 className="section-title mb-4 pb-2 border-b border-brand-border">{title}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",
    goal: "",
    dietPreference: "",
    allergies: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/users/me")
      .then((res) => {
        if (!res.data) return;
        setForm({
          age: res.data.age ?? "",
          gender: res.data.gender ?? "",
          height: res.data.height ?? "",
          weight: res.data.weight ?? "",
          activityLevel: res.data.activityLevel ?? "",
          goal: res.data.goal ?? "",
          dietPreference: res.data.dietPreference ?? "",
          allergies: (res.data.allergies || []).join(", "),
        });
      })
      .catch(() => setError("Failed to load profile"));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.put("/users/me", {
        age: Number(form.age),
        gender: form.gender,
        height: Number(form.height),
        weight: Number(form.weight),
        activityLevel: form.activityLevel,
        goal: form.goal,
        dietPreference: form.dietPreference,
        allergies: form.allergies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      });
      navigate("/dashboard");
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Failed to save profile";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-3xl py-6 sm:py-8 animate-fade-in">
        <div className="mb-8">
          <h1 className="text-2xl font-display font-bold text-brand-text">Profile Setup</h1>
          <p className="text-brand-muted mt-1">Personalize your AI diet plan</p>
        </div>

        {error && (
          <Card className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
            <p className="text-sm text-brand-error font-medium">{error}</p>
          </Card>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-6">
            <Section title="Basic Info">
              <Input
                name="age"
                id="age"
                label="Age"
                value={form.age}
                onChange={handleChange}
                placeholder="Your age"
                type="number"
                required
              />
              <Select
                name="gender"
                id="gender"
                value={form.gender}
                onChange={handleChange}
                label="Gender"
                options={[
                  { label: "Male", value: "male" },
                  { label: "Female", value: "female" },
                ]}
              />
            </Section>
          </Card>

          <Card className="p-6">
            <Section title="Body Metrics">
              <Input
                name="height"
                id="height"
                label="Height (cm)"
                value={form.height}
                onChange={handleChange}
                placeholder="Height in cm"
                type="number"
                required
              />
              <Input
                name="weight"
                id="weight"
                label="Weight (kg)"
                value={form.weight}
                onChange={handleChange}
                placeholder="Weight in kg"
                type="number"
                required
              />
            </Section>
          </Card>

          <Card className="p-6">
            <Section title="Lifestyle & Goals">
              <Select
                name="activityLevel"
                id="activityLevel"
                value={form.activityLevel}
                onChange={handleChange}
                label="Activity Level"
                options={[
                  { label: "Sedentary", value: "sedentary" },
                  { label: "Light", value: "light" },
                  { label: "Moderate", value: "moderate" },
                  { label: "Active", value: "active" },
                ]}
              />
              <Select
                name="goal"
                id="goal"
                value={form.goal}
                onChange={handleChange}
                label="Goal"
                options={[
                  { label: "Fat Loss", value: "fat-loss" },
                  { label: "Weight Gain", value: "gain" },
                  { label: "Maintenance", value: "maintain" },
                ]}
              />
            </Section>
          </Card>

          <Card className="p-6">
            <Section title="Diet Preference">
              <Select
                name="dietPreference"
                id="dietPreference"
                value={form.dietPreference}
                onChange={handleChange}
                label="Diet Type"
                options={[
                  { label: "Vegetarian", value: "veg" },
                  { label: "Eggetarian", value: "egg" },
                  { label: "Non-Vegetarian", value: "nonveg" },
                ]}
              />
              <Input
                name="allergies"
                id="allergies"
                label="Allergies"
                value={form.allergies}
                onChange={handleChange}
                placeholder="Comma separated, e.g. nuts, dairy"
                type="text"
              />
            </Section>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" size="lg" loading={loading}>
              Save & Continue
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}
