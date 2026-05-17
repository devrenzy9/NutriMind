import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

export default function WeightProgress() {
  const [weight, setWeight] = useState("");
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/progress")
      .then((res) => setProgress(res.data || []))
      .catch(() => setProgress([]));
  }, []);

  const saveWeight = async () => {
    if (!weight) return alert("Enter weight");
    setLoading(true);
    try {
      await api.post("/progress/weight", { weight });
      const res = await api.get("/progress");
      setProgress(res.data || []);
      setWeight("");
    } catch {
      alert("Failed to save weight");
    } finally {
      setLoading(false);
    }
  };

  const latestWeight =
    progress.length > 0 ? progress[progress.length - 1].weight : "—";

  const sortedProgress = [...progress].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const chartData = {
    labels: sortedProgress.map((p) => p.date),
    datasets: [
      {
        label: "Weight (kg)",
        data: sortedProgress.map((p) => p.weight),
        borderColor: "#10B981",
        backgroundColor: (ctx) => {
          const chart = ctx.chart;
          const { chartArea } = chart;
          if (!chartArea) return "rgba(16,185,129,0.1)";
          const x0 = chartArea.left;
          const y0 = chartArea.top;
          const gradient = chart.ctx.createLinearGradient(x0, y0, x0, chartArea.bottom);
          gradient.addColorStop(0, "rgba(16,185,129,0.2)");
          gradient.addColorStop(1, "rgba(16,185,129,0.01)");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#10B981",
        pointBorderColor: "#FFFFFF",
        pointBorderWidth: 2,
        pointHoverRadius: 7,
        pointRadius: 4,
        pointHoverBackgroundColor: "#10B981",
        pointHoverBorderColor: "#FFFFFF",
        pointHoverBorderWidth: 3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#F9FAFB",
        bodyColor: "#F9FAFB",
        padding: 12,
        cornerRadius: 10,
        titleFont: { family: "Inter", weight: "600", size: 13 },
        bodyFont: { family: "Inter", size: 13 },
        callbacks: {
          label: function (ctx) {
            return ctx.parsed.y + " kg";
          },
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#9CA3AF", font: { family: "Inter", size: 11 }, maxTicksLimit: 6 },
        grid: { color: "#F3F4F6", drawTicks: false },
        border: { display: false },
      },
      y: {
        ticks: { color: "#9CA3AF", font: { family: "Inter", size: 11 } },
        grid: { color: "#F3F4F6", drawTicks: false },
        border: { display: false },
      },
    },
    interaction: {
      intersect: false,
      mode: "index",
    },
  };

  const weightChange =
    sortedProgress.length >= 2
      ? sortedProgress[sortedProgress.length - 1].weight - sortedProgress[0].weight
      : null;

  const changeColor = weightChange > 0 ? "text-brand-coral" : weightChange < 0 ? "text-brand-primary" : "text-brand-muted";
  const changePrefix = weightChange > 0 ? "+" : "";

  return (
    <Layout>
      <div className="mx-auto max-w-4xl py-6 sm:py-8 space-y-8 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-display font-bold text-brand-text">Weight Progress</h1>
            <p className="text-brand-muted text-sm mt-1">Track your journey over time</p>
          </div>
          {weightChange !== null && (
            <div className={`text-sm font-semibold ${changeColor}`}>
              {changePrefix}{weightChange.toFixed(1)} kg change
            </div>
          )}
        </div>

        {/* Current Weight Card */}
        <Card variant="elevated" className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-primary-light/40 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
            </div>
            <div>
              <p className="text-brand-muted text-sm font-medium">Current Weight</p>
              <p className="text-3xl font-bold text-brand-text">{latestWeight} <span className="text-base font-semibold text-brand-muted">kg</span></p>
            </div>
          </div>
        </Card>

        {/* Update Weight Card */}
        <Card className="p-6">
          <h3 className="font-semibold text-brand-text mb-4">Update Weight</h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <Input
                type="number"
                step="0.1"
                placeholder="Enter current weight in kg"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <Button onClick={saveWeight} variant="primary" loading={loading}>
              Save Weight
            </Button>
          </div>
        </Card>

        {/* Weight Chart */}
        <Card variant="elevated" className="p-6">
          <h3 className="font-semibold text-brand-text mb-4">Weight Trend</h3>
          {sortedProgress.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-center">
              <div className="w-14 h-14 rounded-full bg-brand-soft flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-brand-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
                </svg>
              </div>
              <p className="text-brand-muted">No weight history yet. Log your first weight above!</p>
            </div>
          ) : (
            <div className="h-[300px] w-full">
              <Line data={chartData} options={chartOptions} />
            </div>
          )}
        </Card>

        {/* Weight History */}
        <Card className="p-6">
          <h3 className="font-semibold text-brand-text mb-4">Weight History</h3>
          {sortedProgress.length === 0 ? (
            <p className="text-brand-muted text-center py-6">No history available yet.</p>
          ) : (
            <div className="divide-y divide-brand-border">
              {sortedProgress.map((p, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-3.5 last:border-0"
                >
                  <span className="text-sm text-brand-muted">{p.date}</span>
                  <b className="text-sm font-semibold text-brand-text">{p.weight} kg</b>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </Layout>
  );
}
