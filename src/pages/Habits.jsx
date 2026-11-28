import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";

const Habits = () => {
    const {habits } = useContext(HabitContext)
  return (
    <div>
        total habits: {habits.length}
    </div>
  )
}

export default Habits