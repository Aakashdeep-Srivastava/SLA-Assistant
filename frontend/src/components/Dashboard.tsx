import React from 'react';
import { Leaf, Target, MessageCircle, Award } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/apiService';

export function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = React.useState<any>(null);
  const [recentHabits, setRecentHabits] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsResponse, habitsResponse] = await Promise.all([
          apiService.getUserStats(),
          apiService.getHabits()
        ]);
        
        setStats(statsResponse.stats);
        setRecentHabits((habitsResponse.habits || []).slice(0, 3));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Active Habits',
      value: stats?.totalHabits || 0,
      icon: Target,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600'
    },
    {
      title: 'CO₂ Saved',
      value: `${Math.round(stats?.totalImpact?.co2_saved || 0)}kg`,
      icon: Leaf,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      title: 'Longest Streak',
      value: `${stats?.longestStreak || 0} days`,
      icon: Award,
      color: 'yellow',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600'
    },
    {
      title: 'AI Conversations',
      value: stats?.totalMessages || 0,
      icon: MessageCircle,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.user_metadata?.name || 'Eco Warrior'}! 🌱
        </h1>
        <p className="text-gray-600">
          Here's your sustainability journey overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Habits */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Habits</h2>
          {recentHabits.length > 0 ? (
            <div className="space-y-3">
              {recentHabits.map((habit) => (
                <div key={habit.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{habit.title}</h3>
                    <p className="text-sm text-gray-600 capitalize">{habit.category.replace('_', ' ')}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-emerald-600">
                      {habit.streak} day streak
                    </div>
                    <div className="text-xs text-gray-500">
                      {habit.completed}/{habit.target} completed
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Target className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No habits yet. Start tracking your sustainable actions!</p>
            </div>
          )}
        </div>

        {/* Impact Summary */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Environmental Impact</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">CO₂ Reduced</p>
                  <p className="text-sm text-gray-600">Carbon footprint savings</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-emerald-600">
                  {Math.round(stats?.totalImpact?.co2_saved || 0)}kg
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-blue-600 rounded-full"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Water Saved</p>
                  <p className="text-sm text-gray-600">Conservation efforts</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-blue-600">
                  {Math.round(stats?.totalImpact?.water_saved || 0)}L
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <div className="w-5 h-5 bg-purple-600 rounded"></div>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Waste Diverted</p>
                  <p className="text-sm text-gray-600">From landfills</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-purple-600">
                  {Math.round(stats?.totalImpact?.waste_diverted || 0)}kg
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}