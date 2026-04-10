import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts"

export default function CategoryPieChart({ data = {} }) {

  /**
   ✅ SAFE DATA TRANSFORM
  */
  const chartData =
    data && typeof data === "object"
      ? Object.entries(data)
          .map(([name, value]) => ({
            name,
            value: Number(value) || 0   // ✅ ensure number
          }))
          .filter(item => item.value > 0) // ✅ remove zero values
      : []

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899"
  ]

  return (

    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Category Breakdown
      </h2>

      {/* ✅ EMPTY STATE */}
      {chartData.length === 0 ? (

        <div className="h-[250px] flex items-center justify-center text-gray-400">
          No category data available
        </div>

      ) : (

        <div className="h-[250px]">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label   // ✅ shows labels
              >

                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      )}

    </div>
  )
}