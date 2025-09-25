import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Title, Tooltip, Legend);

const BillingPieChart = ({ billedAmount, insurancePayments }) => {
  const data = {
    labels: [`Billed Amount ($${billedAmount.toLocaleString()})`, `Insurance Payments ($${insurancePayments.toLocaleString()})`],
    datasets: [
      {
        data: [billedAmount, insurancePayments],
        backgroundColor: ["#36A2EB", "#FF6384"],    
        hoverBackgroundColor: ["#36A2EB", "#FF6384"],
      },
    ],
  };
   const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Billed vs Insurance Payments",
        font: { size: 18, weight: "bold" },
        color: "#111",
      },
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            let value = context.raw;
            return `$${value.toLocaleString()}`;
          },
        },
      },
       datalabels: {
        color: "#fff",
        font: { weight: "bold", size: 14 },
        formatter: (value, context) => {
          let total = context.dataset.data.reduce((a, b) => a + b, 0);
          let percentage = ((value / total) * 100).toFixed(1) + "%";
          return percentage; // shows percentage inside pie
        },
      },
    },
  };

  return (
    <div style={{ width: "500px", height: "400px" }}>
      <Pie data={data} options={options}/>
    </div>
  );
};

export default BillingPieChart;