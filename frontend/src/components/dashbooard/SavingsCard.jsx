export default function SavingsCard({ data }) {

  if (!data) return null

  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <h2 className="text-lg font-semibold mb-4">
        Savings Analytics 📊
      </h2>

      <div className="grid grid-cols-2 gap-4 text-sm">

        <div>
          <p className="text-gray-400">Income</p>
          <p className="text-green-400 font-semibold">
            ₹{data.totalIncome}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Expenses</p>
          <p className="text-red-400 font-semibold">
            ₹{data.totalExpense}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Savings</p>
          <p className="text-blue-400 font-semibold">
            ₹{data.savings}
          </p>
        </div>

        <div>
          <p className="text-gray-400">Savings Rate</p>
          <p className="text-purple-400 font-semibold">
            {data.savingsRate}%
          </p>
        </div>

      </div>

      <div className="mt-4 text-sm text-gray-300">
        {data.insight}
      </div>

    </div>
  )
}