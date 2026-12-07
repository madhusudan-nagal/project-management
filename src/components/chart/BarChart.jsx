import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

// "Inventory Management System" → "Inventory…"
const shortLabel = (text) =>
  text.length > 12 ? text.slice(0, 12) + "…" : text;

export default function BarChart({ labels, values, color = "#3b82f6", max }) {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: color,
        borderRadius: 6,
        maxBarThickness: 40,
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: (item) => `${item.raw}%` } }, // tooltip shows "50%"
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          maxRotation: 0, // keep names flat
          callback: function (value) {
            return shortLabel(this.getLabelForValue(value));
          },
        },
      },
      y: {
        beginAtZero: true,
        max,
        ticks: { callback: (value) => `${value}%` },
      }, // "0%" … "100%"
    },
  };

  return (
    <div className="relative h-full">
      <Bar data={data} options={options} />
    </div>
  );
}
