import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function Chart({ loanA, loanB }) {
  const data = loanA.schedule.map((item, index) => ({
    month: index + 1,
    LoanA: item.balance,
    LoanB: loanB.schedule[index]?.balance
  }));

  return (
    <div className="card">
      <h2>Balance Comparison</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />

          <Line
            type="monotone"
            dataKey="LoanA"
            stroke="red"
            strokeWidth={2}
          />

          <Line
            type="monotone"
            dataKey="LoanB"
            stroke="green"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}