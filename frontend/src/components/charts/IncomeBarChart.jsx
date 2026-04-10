import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

const data = [
  { month: "Jan", income: 25000, expense: 12000 },
  { month: "Feb", income: 26000, expense: 13500 },
  { month: "Mar", income: 24000, expense: 12800 },
  { month: "Apr", income: 28000, expense: 15000 },
  { month: "May", income: 27000, expense: 14200 },
  { month: "Jun", income: 29000, expense: 16000 },
]

export default function IncomeBarChart(){
  return(
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:shadow-xl hover:shadow-green-500/10 transition">
      <h3 className="text-lg font-semibold mb-4">Income vs Expense</h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip />
            <Bar dataKey="income" fill="#22c55e" radius={[6,6,0,0]} />
            <Bar dataKey="expense" fill="#ef4444" radius={[6,6,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
