import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Users, UserCheck, Calendar, TrendingUp, MessageSquare, ArrowUp, ArrowDown } from 'lucide-react';
import { dashboardAPI } from '../services/api';

export function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [statsData, setStatsData] = useState({
    totalUsers: { value: 0, change: '+0%', trend: 'up' },
    activeUsers: { value: 0, change: '+0%', trend: 'up' },
    totalEvents: { value: 0, change: '+0%', trend: 'up' },
    messagesToday: { value: 0, change: '+0%', trend: 'up' },
  });
  const [topMessagingActivity, setTopMessagingActivity] = useState<Array<{ event: string; messages: number; users: number }>>([]);
  const [recentActivity, setRecentActivity] = useState<Array<{ action: string; user: string; time: string }>>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsResponse, messagingResponse, activityResponse] = await Promise.all([
          dashboardAPI.getStats(),
          dashboardAPI.getTopMessagingActivity(),
          dashboardAPI.getRecentActivity(),
        ]);

        if (statsResponse.success) {
          setStatsData(statsResponse.data);
        }
        if (messagingResponse.success) {
          setTopMessagingActivity(messagingResponse.data);
        }
        if (activityResponse.success) {
          setRecentActivity(activityResponse.data);
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Fallback to default values on error
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US');
  };

  const stats = [
    {
      title: 'Total Users',
      value: formatNumber(statsData.totalUsers.value),
      change: statsData.totalUsers.change,
      trend: statsData.totalUsers.trend,
      icon: Users,
      color: 'from-blue-600 to-blue-700',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Active Users',
      value: formatNumber(statsData.activeUsers.value),
      change: statsData.activeUsers.change,
      trend: statsData.activeUsers.trend,
      icon: UserCheck,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Total Events',
      value: formatNumber(statsData.totalEvents.value),
      change: statsData.totalEvents.change,
      trend: statsData.totalEvents.trend,
      icon: Calendar,
      color: 'from-blue-800 to-blue-900',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Messages Today',
      value: formatNumber(statsData.messagesToday.value),
      change: statsData.messagesToday.change,
      trend: statsData.messagesToday.trend,
      icon: MessageSquare,
      color: 'from-orange-600 to-orange-700',
      bgColor: 'bg-orange-50',
    },
  ];

  if (loading) {
    return (
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Dashboard</h1>
          <p className="text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2 bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-slate-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm px-3 py-1 rounded-full ${
                    stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-slate-600 text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Messaging Activity */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-800 to-orange-600 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              Top Messaging Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topMessagingActivity.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-orange-50 rounded-xl border border-slate-100 hover:shadow-md transition-all">
                  <div className="flex-1">
                    <h4 className="mb-1">{item.event}</h4>
                    <p className="text-sm text-slate-600">{item.users} active users</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg bg-gradient-to-r from-blue-900 to-orange-600 bg-clip-text text-transparent">{item.messages}</p>
                    <p className="text-sm text-slate-600">messages</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-800 to-orange-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="mb-1">{activity.action}</p>
                    <p className="text-sm text-slate-600">{activity.user}</p>
                  </div>
                  <p className="text-sm text-slate-500">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}