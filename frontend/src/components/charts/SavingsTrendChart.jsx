import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function SavingsTrendChart({ data = [] }) {

  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Savings Trend (%)
      </h2>

      {data.length === 0 ? (

        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No savings data available
        </div>

      ) : (

        <div className="h-[300px]">

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>

              <XAxis dataKey="month" />
              <YAxis unit="%" />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="savings"
                stroke="#22C55E"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      )}

    </div>
  )
}