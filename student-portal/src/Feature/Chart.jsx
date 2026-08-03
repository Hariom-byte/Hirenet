import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const data = [
  { branch: "CSE", placed: 100 },
  { branch: "AIML", placed: 80 },
  { branch: "IT", placed: 60 },
];

function ChartComponent() {
  return (
    <BarChart width={500} height={300} data={data}>
      <XAxis dataKey="branch" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="placed" fill="#8884d8" />
    </BarChart>
  );
}

export default ChartComponent;