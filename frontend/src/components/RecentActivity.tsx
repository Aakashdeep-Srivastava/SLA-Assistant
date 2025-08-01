import React from 'react';
import { CheckCircle, Target, Lightbulb, MessageCircle } from 'lucide-react';

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: 'habit_completed',
      title: 'Completed "Use reusable water bottle"',
      time: '2 hours ago',
      icon: CheckCircle,
      color: 'text-emerald-600'
    },
    {
      id: 2,
      type: 'recommendation_viewed',
      title: 'Viewed "Green Bites Cafe"',
      time: '4 hours ago',
      icon: Lightbulb,
      color: 'text-yellow-600'
    },
    {
      id: 3,
      type: 'chat_message',
      title: 'Asked AI coach about sustainable fashion',
      time: '1 day ago',
      icon: MessageCircle,
      color: 'text-blue-600'
    },
    {
      id: 4,
      type: 'habit_created',
      title: 'Added new habit "Compost food scraps"',
      time: '2 days ago',
      icon: Target,
      color: 'text-purple-600'
    },
    {
      id: 5,
      type: 'habit_completed',
      title: 'Completed "Take public transport"',
      time: '2 days ago',
      icon: CheckCircle,
      color: 'text-emerald-600'
    }
  ];

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = activity.icon;
        return (
          <div key={activity.id} className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center`}>
              <Icon className={`w-4 h-4 ${activity.color}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{activity.title}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}