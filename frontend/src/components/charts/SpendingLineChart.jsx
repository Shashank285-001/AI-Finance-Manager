import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function SpendingLineChart({ data = [] }){

  /**
   ✅ SAFE DATA TRANSFORM
  */
  const chartData = Array.isArray(data)
    ? data.map(item => ({
        date: item?.date
          ? new Date(item.date).toLocaleDateString()
          : "N/A",
        amount: item?.amount || 0
      }))
    : []

  return(

    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Spending Trend
      </h2>

      {/* ✅ EMPTY STATE */}
      {chartData.length === 0 ? (

        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No spending data available
        </div>

      ) : (

        <div className="h-[250px]">  {/* ✅ FIXED HEIGHT */}

          <ResponsiveContainer width="100%" height="100%">

            <LineChart data={chartData}>

              <XAxis dataKey="date" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#3B82F6"
                strokeWidth={2}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      )}

    </div>
  )
}