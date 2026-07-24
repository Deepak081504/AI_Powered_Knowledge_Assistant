import React, { useEffect, useState } from 'react';
import StatsCard from "../../components/dashboard/StatsCard";
import RecentChats from "../../components/dashboard/RecentChats";
import RecentDocuments from "../../components/dashboard/RecentDocuments";
import AnalyticsChart from '../../components/analytics/AnalyticsChart';
import { getAnalytics } from '../../services/analyticsService';

export default function Dashboard() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics();
        setAnalyticsData(data);
      } catch (error) {
        console.error("Analytics fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  return (
    <div className="p-6 space-y-6 text-white min-h-screen">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="Total Documents" 
          value={analyticsData?.total_documents || 0} 
        />
        <StatsCard 
          title="Total Questions" 
          value={analyticsData?.total_questions || 0} 
        />
        <StatsCard 
          title="Active Users" 
          value={analyticsData?.active_users || 0} 
        />
      </div>

      {/* Chart Section */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Activity Overview</h2>
        <AnalyticsChart data={analyticsData?.chart_data} />
      </div>

      {/* Recent Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RecentDocuments documents={analyticsData?.recent_documents} />
        <RecentChats chats={analyticsData?.recent_chats} />
      </div>
    </div>
  );
}