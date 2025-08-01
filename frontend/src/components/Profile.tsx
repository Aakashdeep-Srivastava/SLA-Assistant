import React from 'react';
import { User, MapPin, Leaf, Settings } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/apiService';

export function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = React.useState<any>(null);
  const [stats, setStats] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const [editing, setEditing] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    location: '',
    cultural_preferences: [] as string[],
    sustainability_level: 1
  });

  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileResponse, statsResponse] = await Promise.all([
          apiService.getUserProfile(),
          apiService.getUserStats()
        ]);
        
        setProfile(profileResponse.profile);
        setStats(statsResponse.stats);
        setFormData({
          name: profileResponse.profile.name || '',
          location: profileResponse.profile.location || '',
          cultural_preferences: profileResponse.profile.cultural_preferences || [],
          sustainability_level: profileResponse.profile.sustainability_level || 1
        });
      } catch (error) {
        console.error('Error fetching profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async () => {
    try {
      const response = await apiService.updateUserProfile(formData);
      setProfile(response.profile);
      setEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="space-y-4">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-48 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        <button
          onClick={() => editing ? handleSave() : setEditing(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
          {editing ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Info */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {editing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  profile?.name || 'User'
                )}
              </h2>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                {editing ? (
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="input-field"
                    placeholder="Enter your location"
                  />
                ) : (
                  <p className="text-gray-900">{profile?.location || 'Not specified'}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Leaf className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Sustainability Level</label>
                {editing ? (
                  <select
                    value={formData.sustainability_level}
                    onChange={(e) => setFormData({ ...formData, sustainability_level: parseInt(e.target.value) })}
                    className="input-field"
                  >
                    <option value={1}>1 - Beginner</option>
                    <option value={2}>2 - Learning</option>
                    <option value={3}>3 - Intermediate</option>
                    <option value={4}>4 - Advanced</option>
                    <option value={5}>5 - Expert</option>
                  </select>
                ) : (
                  <p className="text-gray-900">Level {profile?.sustainability_level || 1}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cultural Preferences</label>
              <div className="flex flex-wrap gap-2">
                {(profile?.cultural_preferences || []).map((pref: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm"
                  >
                    {pref}
                  </span>
                ))}
                {(!profile?.cultural_preferences || profile.cultural_preferences.length === 0) && (
                  <p className="text-gray-500 text-sm">No preferences set</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Impact</h3>
          <div className="space-y-4">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-600">
                {stats?.totalHabits || 0}
              </div>
              <div className="text-sm text-gray-600">Active Habits</div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {stats?.longestStreak || 0}
              </div>
              <div className="text-sm text-gray-600">Longest Streak</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round(stats?.totalImpact?.co2_saved || 0)}kg
              </div>
              <div className="text-sm text-gray-600">CO₂ Saved</div>
            </div>
            
            <div className="text-center p-4 bg-teal-50 rounded-lg">
              <div className="text-2xl font-bold text-teal-600">
                {Math.round(stats?.totalImpact?.water_saved || 0)}L
              </div>
              <div className="text-sm text-gray-600">Water Saved</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}