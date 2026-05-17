import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";

function Ring({ value, total, label, color }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  const r = 42;
  const stroke = 8;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg width="110" height="110" viewBox="0 0 110 110">
          <circle
            cx="55" cy="55" r={r}
            stroke="currentColor"
            strokeWidth={stroke}
            fill="none"
            className="text-gray-100 dark:text-gray-800"
          />
          <circle
            cx="55" cy="55" r={r}
            stroke={color}
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={c}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold text-brand-text">{percent}%</span>
        </div>
      </div>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-brand-muted">{label}</p>
    </div>
  );
}

function MealCard({ meal, items, status, onToggleEaten, onToggleSkipped }) {
  return (
    <Card className="p-5 card-hover">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold capitalize text-brand-primary">{meal}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => onToggleEaten(meal, true)}
            className={`pill text-xs px-3 py-1 ${
              status === true
                ? "bg-brand-primary text-white shadow-glow"
                : "bg-brand-soft text-brand-muted hover:bg-brand-primary hover:text-white"
            }`}
          >
            Eaten
          </button>
          <button
            onClick={() => onToggleSkipped(meal, false)}

            className={`pill text-xs px-3 py-1 ${
              status === false
                ? "bg-brand-coral text-white"
                : "bg-brand-soft text-brand-muted hover:bg-brand-coral hover:text-white"
            }`}
          >
            Skipped
          </button>
        </div>
      </div>
      <ul className="space-y-1.5 list-inside list-disc text-sm text-brand-text-secondary">
        {(items || []).map((item, i) => (
          <li key={`${item.name || item}-${i}`} className="leading-relaxed">
            {item.name || item}
          </li>
        ))}
      </ul>
    </Card>
  );
}

const normalizeMealItems = (items = []) =>
  items.map((item) => (typeof item === "string" ? { name: item } : item));

export default function Dashboard() {
  const navigate = useNavigate();
  const [diet, setDiet] = useState(null);
  const [mealLogs, setMealLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [profileMeta, setProfileMeta] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const profileRes = await api.get("/users/me");
        setProfileMeta(profileRes.data || null);
        if (!profileRes.data?.profileComplete) {
          navigate("/profile");
          return;
        }
        const [dietRes, mealsRes] = await Promise.all([
          api.get("/diet/current"),
          api.get("/meals/today"),
        ]);
        setDiet(dietRes.data || null);
        setMealLogs(mealsRes.data || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard data");
      }
    };
    loadData();
  }, [navigate]);

  const generateDiet = async () => {
    try {
      setLoading(true);
      setError("");
      await api.post("/diet/generate?force=true");
      const res = await api.get("/diet/current");
      setDiet(res.data || null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate diet plan");
    } finally {
      setLoading(false);
    }
  };

  const getMealStatus = (meal) => mealLogs.find((m) => m.mealType === meal)?.eaten;

  const toggleMeal = async (meal, eaten) => {
    setMealLogs((prev) => {
      const filtered = prev.filter((m) => m.mealType !== meal);
      return [...filtered, { mealType: meal, eaten }];
    });
    try {
      await api.post("/meals/toggle", { mealType: meal, eaten });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update meal status");
    }
  };

  const consumed = mealLogs.reduce(
    (acc, log) => {
      if (!log.eaten) return acc;
      const mealData = diet?.mealNutrition?.[log.mealType];
      if (!mealData) return acc;
      return {
        protein: acc.protein + (mealData.protein || 0),
        carbs: acc.carbs + (mealData.carbs || 0),
        fats: acc.fats + (mealData.fats || 0),
      };
    },
    { protein: 0, carbs: 0, fats: 0 }
  );

  const totalMeals = diet?.meals ? Object.keys(diet.meals).length : 0;
  const eatenMeals = mealLogs.filter((m) => m.eaten).length;
  const compliance = totalMeals ? Math.round((eatenMeals / totalMeals) * 100) : 0;

  if (!diet) {
    return (
      <Layout>
        <div className="min-h-[75vh] flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-2xl bg-brand-primary-light/40 flex items-center justify-center mb-6 shadow-glow">
            <svg className="w-10 h-10 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          {error && <p className="mb-4 text-sm text-brand-error font-medium">{error}</p>}
          <h2 className="text-2xl font-display font-bold text-brand-text mb-2">No Diet Plan Yet</h2>
          <p className="text-brand-muted mb-8 max-w-md">
            Generate your personalized AI diet plan to get started. Based on your profile and goals.
          </p>
          <Button onClick={generateDiet} variant="primary" size="xl" disabled={loading}>
            {loading ? "Generating..." : "Generate Diet Plan"}
          </Button>
        </div>
      </Layout>
    );
  }

  const meals = diet.meals || {};

  return (
    <Layout>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 py-4 lg:grid-cols-3 animate-fade-in">
        {/* LEFT COLUMN — Calorie target + Meals */}
        <div className="space-y-8 lg:col-span-2">
          {/* Daily Target Card — inspired by MyFitnessPal energy ring */}
          <Card variant="elevated" className="p-6 sm:p-8 bg-gradient-to-br from-brand-primary-light/30 to-brand-surface overflow-hidden relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
            <p className="muted-label">Daily Target</p>
            <div className="flex items-baseline gap-2 mt-1">
              <h2 className="text-4xl sm:text-5xl font-bold font-display text-brand-primary">{diet.totalCalories}</h2>
              <span className="text-brand-muted font-medium text-lg">kcal</span>
            </div>
            <p className="text-brand-muted text-sm mt-1">calories per day</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="macro-badge text-chart-protein">
                <span className="w-2 h-2 rounded-full bg-chart-protein" />
                Protein {diet.macros?.protein || 0}g
              </span>
              <span className="macro-badge text-chart-carbs">
                <span className="w-2 h-2 rounded-full bg-chart-carbs" />
                Carbs {diet.macros?.carbs || 0}g
              </span>
              <span className="macro-badge text-chart-fats">
                <span className="w-2 h-2 rounded-full bg-chart-fats" />
                Fats {diet.macros?.fats || 0}g
              </span>
              <span className="macro-badge text-brand-muted">
                BMI {diet.bmi || profileMeta?.bmi || "N/A"}
              </span>
            </div>
          </Card>

          {/* Today's Meals */}
          <div>
            <h2 className="text-xl font-bold text-brand-text mb-4">Today's Meals</h2>
            {error && <p className="mb-3 text-sm text-brand-error font-medium">{error}</p>}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {Object.keys(meals).map((meal) => {
                const status = getMealStatus(meal);
                return (
                  <MealCard
                    key={meal}
                    meal={meal}
                    items={normalizeMealItems(meals[meal] || [])}
                    status={status}
                    onToggleEaten={toggleMeal}
                    onToggleSkipped={toggleMeal}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Macro split + Compliance */}
        <div className="space-y-6">
          {/* Macro Split */}
          <Card variant="elevated" className="p-6">
            <h2 className="section-title mb-6">Macro Split</h2>
            <div className="flex justify-between">
              <Ring
                value={consumed.protein}
                total={diet.macros?.protein || 0}
                label="Protein"
                color="#7C3AED"
              />
              <Ring
                value={consumed.carbs}
                total={diet.macros?.carbs || 0}
                label="Carbs"
                color="#F59E0B"
              />
              <Ring
                value={consumed.fats}
                total={diet.macros?.fats || 0}
                label="Fats"
                color="#EF4444"
              />
            </div>
          </Card>

          {/* Compliance */}
          <Card className="p-6">
            <h2 className="section-title mb-4">Today's Compliance</h2>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-soft">
              <div
                className="h-full bg-gradient-to-r from-brand-primary to-brand-primary-dark rounded-full transition-all duration-700 ease-out"
                style={{ width: `${compliance}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-3">
              <p className="font-semibold text-brand-text-secondary">{compliance}% followed</p>
              <span className="text-xs text-brand-muted">
                {eatenMeals} of {totalMeals} meals
              </span>
            </div>
          </Card>

          {/* Regenerate Plan */}
          <Card className="p-6">
            <Button
              onClick={generateDiet}
              variant="outline-primary"
              size="lg"
              className="w-full"
              loading={loading}
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
              </svg>
              Regenerate Plan
            </Button>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
