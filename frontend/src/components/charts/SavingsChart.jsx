import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

export default function SavingsChart({ data = [] }) {

  /**
   ✅ SAFE DATA
  */
  const chartData = Array.isArray(data) ? data : []

  return (

    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Savings Trend 📈
      </h2>

      {chartData.length === 0 ? (

        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No savings data available
        </div>

      ) : (

        <div className="h-[300px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={chartData}>

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Line
                type="monotone"
                dataKey="income"
                stroke="#10B981"
                strokeWidth={2}
                name="Income"
              />

              <Line
                type="monotone"
                dataKey="expense"
                stroke="#EF4444"
                strokeWidth={2}
                name="Expense"
              />

              <Line
                type="monotone"
                dataKey="savings"
                stroke="#3B82F6"
                strokeWidth={2}
                name="Savings"
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      )}

    </div>
  )
}