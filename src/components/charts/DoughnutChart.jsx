import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function DoughnutChart({
  labels,
  values,
  colors,
  centerText,
  showLegend = true,
}) {
  const data = {
    labels,
    datasets: [{ data: values, backgroundColor: colors, borderWidth: 0 }],
  };

  const options = {
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      legend: {
        display: showLegend,
        position: "bottom",
        labels: { boxWidth: 10, font: { size: 11 } },
      },
    },
  };

  return (
    <div className="relative h-full">
      <Doughnut data={data} options={options} />
      {centerText && (
        <div
          className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
            showLegend ? "pb-8" : ""
          }`}
        >
          <span className="text-2xl font-bold">{centerText}</span>
        </div>
      )}
    </div>
  );
}
