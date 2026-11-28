import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";
import calculateStreak from "../utils/CalculateStreak";

const Statistics = () => {
  const { habits } = useContext(HabitContext);

  const today = new Date().toISOString().split("T")[0];

  const totalcompletionToday = habits.reduce((total, habit) => {
    if (habit.completedDates.includes(today)) {
      return total + 1;
    }
    return total;
  }, 0);

  const totalCompletion = habits.reduce((total, habit) => {
    return total + habit.completedDates.length;
  }, 0);

  const bestCurrentStreak = habits.reduce(
    (total, habit) => Math.max(total, calculateStreak(habit.completedDates)),
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Statistics</h1>
        <p className="text-sm text-gray-500 mt-1">
          Long-term consistency and streak performance
        </p>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-medium text-gray-500">Total Habits</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {habits.length}
          </p>
          <p className="text-xs text-gray-400 mt-2">Active tracked habits</p>
        </div>

        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-medium text-gray-500">
            Completed Today
          </h3>
          <p className="text-3xl font-bold text-emerald-600 mt-2">
            {totalcompletionToday}
          </p>
          <p className="text-xs text-gray-400 mt-2">Logged for {today}</p>
        </div>


        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-medium text-gray-500">
            Total Completions
          </h3>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            {totalCompletion}
          </p>
          <p className="text-xs text-gray-400 mt-2">All-time check-ins</p>
        </div>


        <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-medium text-gray-500">Best Streak</h3>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {bestCurrentStreak}
            <span className="text-base font-medium text-gray-500 ml-1.5">
              {bestCurrentStreak === 1 ? "day" : "days"}
            </span>
          </p>
          <p className="text-xs text-gray-400 mt-2">Highest active streak</p>
        </div>
      </div>
    </div>
  );
};

export default Statistics;