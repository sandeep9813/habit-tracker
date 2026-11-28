import {useContext } from 'react';
import { HabitContext } from '../context/HabitContext';
import calculateStreak from '../utils/CalculateStreak';




const HabitCard = ({habit}) => {
    const { deleteHabit,toggleHabit } = useContext(HabitContext);

    const today = new Date().toISOString().split("T")[0];

    const isCompleted = habit.completedDates.includes(today);

    const streak = calculateStreak(habit.completedDates)

  return (
  <div
  className={`flex flex-col justify-between p-5 rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 ${
    isCompleted
      ? "bg-gray-50/80 border-emerald-200"
      : "bg-white border-gray-200"
  }`}
>
  {/* Card Header: Title & Date */}
  <div className="mb-4">
    <div className="flex items-start justify-between gap-2">
      <h3
        className={`text-lg font-semibold transition-colors ${
          isCompleted ? "line-through text-gray-400" : "text-gray-800"
        }`}
      >
        {habit.title}
      </h3>

      {isCompleted && (
        <span className="shrink-0 px-2 py-0.5 text-[11px] font-medium text-emerald-700 bg-emerald-100 rounded-full">
          Done
        </span>
      )}
    </div>

    <p className="text-xs text-gray-400 mt-1">
      Created: {habit.createdAt}
    </p>
   <p className="text-xs text-gray-400 mt-1">
  {streak > 0 ? `🔥 ${streak} day streak` : "No active streak"}
</p>
  </div>

 
  <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
    <button
      onClick={() => toggleHabit(habit.id)}
      className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 ${
        isCompleted
          ? "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-500"
          : "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 focus:ring-indigo-500"
      }`}
    >
      {isCompleted ? "✓ Completed" : "Mark as Completed"}
    </button>

    <button
      onClick={() => deleteHabit(habit.id)}
      className="px-3 py-2 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 transition-colors duration-200 cursor-pointer"
    >
      Delete
    </button>
  </div>
</div>
  )
}

export default HabitCard