import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI } from '../services/api';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatsCard from '../components/StatsCard';
import RevenueChart from '../components/RevenueChart';
import UserAnalytics from '../components/UserAnalytics';
import RecentSales from '../components/RecentSales';
import ActivityFeed from '../components/ActivityFeed';
import { DollarSign, Users, CreditCard, Activity } from 'lucide-react';

function Dashboard({ setToken }) {
  const [stats, setStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [userAnalytics, setUserAnalytics] = useState([]);
  const [recentSales, setRecentSales] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, revenueRes, salesRes, activityRes, analyticsRes] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getRevenueChart(),
        dashboardAPI.getRecentSales(),
        dashboardAPI.getActivity(),
        dashboardAPI.getUserAnalytics(),
      ]);

      setStats(statsRes.data);
      setRevenueData(revenueRes.data);
      setRecentSales(salesRes.data);
      setActivities(activityRes.data);
      setUserAnalytics(analyticsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      if (error.response?.status === 401) {
        setToken(null);
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setToken(null);
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Total Revenue"
                value={`$${stats?.totalRevenue?.toLocaleString()}`}
                change={stats?.revenueChange}
                icon={DollarSign}
                color="blue"
              />
              <StatsCard
                title="Subscriptions"
                value={stats?.subscriptions?.toLocaleString()}
                change={stats?.subscriptionsChange}
                icon={Users}
                color="green"
              />
              <StatsCard
                title="Sales"
                value={stats?.sales?.toLocaleString()}
                change={stats?.salesChange}
                icon={CreditCard}
                color="purple"
              />
              <StatsCard
                title="Active Users"
                value={stats?.activeUsers?.toLocaleString()}
                change={stats?.activeUsersChange}
                icon={Activity}
                color="orange"
              />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <RevenueChart data={revenueData} />
              <UserAnalytics data={userAnalytics} />
            </div>

            {/* Recent Sales and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentSales sales={recentSales} />
              <ActivityFeed activities={activities} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
