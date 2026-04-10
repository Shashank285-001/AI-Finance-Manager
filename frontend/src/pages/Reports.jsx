import { useEffect, useState } from "react"

import Layout from "../components/layout/Layout"

import SpendingLineChart from "../components/charts/SpendingLineChart"
import CategoryPieChart from "../components/charts/CategoryPieChart"
import IncomeBarChart from "../components/charts/IncomeBarChart"

import { getDashboardData } from "../api/dashboard"
import { getInsights } from "../api/insight"

export default function Reports(){

  const [data,setData] = useState(null)
  const [insights,setInsights] = useState([])

  useEffect(()=>{
    fetchReports()
  },[])

  const fetchReports = async ()=>{

    try{

      const dashboard = await getDashboardData()
      const insightData = await getInsights()

      setData(dashboard)

      if(Array.isArray(insightData)){
        setInsights(insightData)
      }else{
        setInsights(insightData.insights || [])
      }

    }catch(err){
      console.log("Report error:",err)
    }

  }

  if(!data){
    return(
      <Layout>
        <div className="text-center mt-20 text-gray-400">
          Loading Reports...
        </div>
      </Layout>
    )
  }

  const totalSpending = data.total || 0
  const totalIncome = data.totalIncome || 0
  const savings = totalIncome - totalSpending

  return(

    <Layout>

      <h1 className="text-3xl font-bold mb-6">
        Financial Reports 📊
      </h1>

      {/* Top Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
          <p className="text-gray-400">Total Spending</p>
          <h2 className="text-2xl font-bold mt-2 text-red-400">
            ₹{totalSpending}
          </h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
          <p className="text-gray-400">Total Income</p>
          <h2 className="text-2xl font-bold mt-2 text-green-400">
            ₹{totalIncome}
          </h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
          <p className="text-gray-400">Net Savings</p>
          <h2 className="text-2xl font-bold mt-2 text-blue-400">
            ₹{savings}
          </h2>
        </div>

      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">

        <SpendingLineChart data={data.recent || []} />

        <CategoryPieChart data={data.categories || []} />

      </div>

      <IncomeBarChart/>

      {/* AI Insights */}
      <div className="mt-10 bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-6 rounded-xl border border-blue-500/20">

        <h2 className="text-xl font-semibold mb-2">
          AI Insight 🤖
        </h2>

        {insights.length === 0 ? (
          <p className="text-gray-400">
            No insights available.
          </p>
        ) : (
          insights.map((item,index)=>(
            <p key={index} className="text-gray-300 mb-2">
              {item}
            </p>
          ))
        )}

      </div>

    </Layout>

  )
}