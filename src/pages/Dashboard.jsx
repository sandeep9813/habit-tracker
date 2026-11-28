import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";

const Dashboard = () => {
  const { habits } = useContext(HabitContext);

  const today = new Date().toISOString().split("T")[0];

  const completed = habits.filter((habit) =>
    habit.completedDates.includes(today)
  );

  const totalHabits = habits.length;
  const completedCount = completed.length;
  const remainingHabits = totalHabits - completedCount;
  const percentage =
    totalHabits > 0 ? Math.round((completedCount / totalHabits) * 100) : 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
   
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">
          Your daily habit overview for {today}
        </p>
      </div>

  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Habits */}
        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Total Habits</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalHabits}</p>
        </div>

      
        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Completed Today</h3>
          <p className="text-3xl font-bold text-emerald-600 mt-2">
            {completedCount}
          </p>
        </div>

    
        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium">Remaining</h3>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {remainingHabits}
          </p>
        </div>

       
        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-gray-500 text-sm font-medium">Daily Progress</h3>
            <span className="text-sm font-semibold text-indigo-600">
              {percentage}%
            </span>
          </div>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            {percentage}%
          </p>
          
          <div className="w-full bg-gray-100 rounded-full h-2 mt-3 overflow-hidden">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;