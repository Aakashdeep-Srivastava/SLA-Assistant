import React, { useState, useEffect } from 'react';

interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: string;
}

const Recommendations: React.FC = () => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        // Replace with actual API call
        const response = await fetch('/api/recommendations');
        if (response.ok) {
          const data = await response.json();
          setRecommendations(data);
        } else {
          throw new Error('Failed to fetch recommendations');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Recommendations</h3>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <h3 className="text-lg font-semibold mb-4">Recommendations</h3>
        <div className="text-red-500 text-center py-4">
          Error loading recommendations: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="text-lg font-semibold mb-4">Recommendations</h3>
      {recommendations.length === 0 ? (
        <div className="text-gray-500 text-center py-4">
          No recommendations available at the moment.
        </div>
      ) : (
        <div className="space-y-4">
          {recommendations.map((recommendation) => (
            <div
              key={recommendation.id}
              className="border-l-4 border-blue-500 pl-4 py-2"
            >
              <h4 className="font-medium text-gray-900">
                {recommendation.title}
              </h4>
              <p className="text-sm text-gray-600 mt-1">
                {recommendation.description}
              </p>
              <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                {recommendation.category}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
