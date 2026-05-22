const RecentActivity = () => {
  const activities = [
    {
      id: 1,
      message: "New order placed by Raman",
      time: "2 mins ago",
    },
    {
      id: 2,
      message: "MacBook Pro stock updated",
      time: "10 mins ago",
    },
    {
      id: 3,
      message: "New user registered",
      time: "25 mins ago",
    },
    {
      id: 4,
      message: "Payment received for ORD-1002",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      <div className="space-y-6">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex gap-4"
          >
            <div className="w-3 h-3 rounded-full bg-blue-600 mt-2" />

            <div>
              <p className="font-medium">
                {activity.message}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {activity.time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;