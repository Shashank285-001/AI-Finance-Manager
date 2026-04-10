export default function SavingsCard({ savings = 0, rate = 0 }) {

  return (
    <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">

      <p className="text-gray-400">Savings</p>

      <h2 className="text-2xl font-bold text-green-400 mt-2">
        ₹{savings}
      </h2>

      <p className="text-sm text-gray-400 mt-1">
        {rate}% savings rate
      </p>

    </div>
  )
}