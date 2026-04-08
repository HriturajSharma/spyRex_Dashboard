import React from "react";
import ReactApexChart from "react-apexcharts";

const DemoChart = () => {
  const series = [44, 55, 41];

  const options = {
    chart: {
      type: "donut",
      toolbar: {
        show: false,
      },
    },

    labels: ["Sales", "Marketing", "Quantity"],

    colors: ["#212121", "#e3e3e3", "#BFC9D1"],

    legend: {
      position: "bottom",
      fontSize: "14px",
      labels: {
        colors: "#6B7290",
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      show: false,
    },

    plotOptions: {
      pie: {
        expandOnClick: true,
        donut: {
          size: "65%",
          labels: {
            show: true,

            name: {
              show: true,
              fontSize: "14px",
              color: "#6B7290",
            },

            value: {
              show: true,
              fontSize: "18px",
              fontWeight: 600,
              color: "#111",
            },

            total: {
              show: true,
              label: "Total",
              fontSize: "14px",
              color: "#6B7290",
              formatter: function (w) {
                return w.globals.seriesTotals.reduce((a, b) => a + b, 0);
              },
            },
          },
        },
      },
    },

    tooltip: {
      y: {
        formatter: function (val) {
          return val;
        },
      },
    },

    responsive: [
      {
        breakpoint: 768,
        options: {
          chart: {
            height: 200,
          },
          legend: {
            position: "bottom",
          },
        },
      },
      {
        breakpoint: 480,
        options: {
          chart: {
            height: 180,
          },
        },
      },
    ],
  };

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center">
      
      {/* Title */}
      <h2 className="text-lg font-semibold text-gray-700 mb-4">
        Sales Overview
      </h2>

      {/* Chart */}
      <ReactApexChart
        options={options}
        series={series}
        type="donut"
        height={180}
      />
    </div>
  );
};

export default DemoChart;