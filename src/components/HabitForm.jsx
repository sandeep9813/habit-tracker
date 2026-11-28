import { useContext, useState } from "react";
import { HabitContext } from "../context/HabitContext";

const HabitForm = () => {
  const [text, setText] = useState("");
  const { addHabit } = useContext(HabitContext);
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    addHabit(text);
    setText("");
  };
  return (
   <div className="max-w-md mx-auto mt-6">
  <form 
    onSubmit={handleSubmit} 
    className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm border border-gray-200"
  >
    <input
      type="text"
      value={text}
      placeholder="Add a new habit..."
      onChange={(e) => setText(e.target.value)}
      className="flex-1 px-3 py-2 text-sm text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none"
    />

    <button
      type="submit"
      className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1 transition-colors duration-200 cursor-pointer"
    >
      Add Habit
    </button>
  </form>
</div>
  );
};

export default HabitForm;
