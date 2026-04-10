import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

export default function IncomeExpenseChart({ data = [] }) {

  return (

    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Income vs Expense
      </h2>

      {data.length === 0 ? (

        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No data available
        </div>

      ) : (

        <div className="h-[300px]">

          <ResponsiveContainer width="100%" height="100%">

            <BarChart data={data}>

              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />

              <Bar dataKey="income" fill="#10B981" />
              <Bar dataKey="expense" fill="#EF4444" />

            </BarChart>

          </ResponsiveContainer>

        </div>

      )}

    </div>
  )
}