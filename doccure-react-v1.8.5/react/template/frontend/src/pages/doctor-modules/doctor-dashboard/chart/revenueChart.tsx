import React from "react";
import ReactApexChart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const RevenueChart: React.FC = () => {
  const series = [
    {
      name: "High",
      data: [50, 40, 15, 45, 35, 48, 65],
    },
  ];

  const options: ApexOptions = {
    chart: {
      height: 220,
      type: "bar",
      stacked: true,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "50%",
      },
    },
    colors: ["#0E82FD"],
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 1,
    },
    xaxis: {
      categories: ["M", "T", "W", "T", "F", "S", "S"],
    },
    tooltip: {
      y: {
        formatter: (val: number) => `$ ${val}k`,
      },
    },
  };

  return (
    <div id="revenue-chart">
      <ReactApexChart
        options={options}
        series={series}
        type="bar"
        height={220}
      />
    </div>
  );
};

export default RevenueChart;
