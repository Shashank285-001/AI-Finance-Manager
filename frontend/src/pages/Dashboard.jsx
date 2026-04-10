import { useEffect, useState, useContext } from "react";
import { getDashboardData } from "../api/dashboard";
import { getBudgetAlerts } from "../api/budget";
import { getSavingsAnalytics } from "../api/analytics";
import { RefreshContext } from "../context/RefreshContext";

import Layout from "../components/layout/Layout";

import BalanceCard from "../components/dashbooard/BalanceCard";
import InsightCard from "../components/dashbooard/InsightCard";
import PredictionCard from "../components/dashbooard/PredictionCard";
import ExpenseCard from "../components/dashbooard/ExpenseCard";

import SpendingLineChart from "../components/charts/SpendingLineChart";
import CategoryPieChart from "../components/charts/CategoryPieChart";
import IncomeBarChart from "../components/charts/IncomeBarChart";
import IncomeExpenseChart from "../components/charts/IncomeExpenseChart";
import SavingsChart from "../components/charts/SavingsChart";
import SavingsTrendChart from "../components/charts/SavingsTrendChart";

import SavingsCard from "../components/dashbooard/SavingsCard";
import AIInsights from "../components/dashbooard/AIInsights";

export default function Dashboard() {
  const { refresh } = useContext(RefreshContext);

  const [data, setData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  /* =========================
     FETCH ALL DATA
  ========================= */
  useEffect(() => {
    fetchAll();
  }, [refresh]);

  const fetchAll = async () => {
    try {
      const [dashboardRes, alertsRes, analyticsRes] = await Promise.all([
        getDashboardData(),
        getBudgetAlerts(),
        getSavingsAnalytics(),
      ]);

      console.log("Dashboard:", dashboardRes);
      console.log("Alerts:", alertsRes);
      console.log("Analytics:", analyticsRes);

      setData(dashboardRes || {});
      setAlerts(alertsRes || []); // ✅ FIXED
      setAnalytics(analyticsRes || null);
    } catch (err) {
      console.log("Dashboard Error:", err);
    }
  };

  /* =========================
     LOADING STATE
  ========================= */
  if (!data) {
    return (
      <Layout>
        <div className="text-center mt-20 text-gray-400">
          Loading Dashboard...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* HEADER */}
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* =========================
         🚨 ALERTS
      ========================= */}
      {alerts.length > 0 && (
        <div className="mb-6 space-y-3">
          {alerts.map((a, i) => (
            <div
              key={i}
              className={`px-4 py-3 rounded-lg border flex justify-between items-center shadow-md
                ${
                  a.type === "danger"
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-yellow-500/10 border-yellow-500 text-yellow-400"
                }`}
            >
              <span>{a.message}</span>

              <span className="text-xs opacity-70">{a.percent || ""}</span>
            </div>
          ))}
        </div>
      )}

      {/* =========================
         CARDS
      ========================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <BalanceCard total={data.total || 0} />
        <InsightCard />
        <PredictionCard />
        <ExpenseCard recent={data.recent || []} />
      </div>

      {/* =========================
         SAVINGS SECTION
      ========================= */}
      {analytics && (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SavingsCard data={analytics} />

          {Array.isArray(analytics?.trend) && analytics.trend.length > 0 && (
            <SavingsChart data={analytics.trend} />
          )}
        </div>
      )}

      {/* =========================
         CHARTS
      ========================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
        <SpendingLineChart data={data.recent || []} />
        <CategoryPieChart data={data.categories || {}} />
      </div>

      {/* =========================
         INCOME VS EXPENSE
      ========================= */}
      <div className="mt-6">
        <IncomeExpenseChart data={data.monthlyData || []} />
      </div>
      <div className="mt-6">
        <SavingsTrendChart data={data.savingsTrend || []} />
      </div>

      {/* =========================
         AI INSIGHTS
      ========================= */}
      <div className="mt-8">
        <AIInsights />
      </div>

      {/* =========================
         INCOME BAR
      ========================= */}
      <div className="mt-6">
        <IncomeBarChart />
      </div>
    </Layout>
  );
}
