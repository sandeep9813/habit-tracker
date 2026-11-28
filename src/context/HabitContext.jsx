import { createContext, useState } from "react";

export const HabitContext = createContext();

const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);

  const addHabit =(title)=>{
    setHabits((prev)=>
    [...prev,{
        id: Date.now(),
        title,
        completedDates: [],
        createdAt: new Date().toISOString().split('T')[0]
    }]
    )
  }

  return (
    <HabitContext.Provider value={{ habits,addHabit }}>
     {children}
    </HabitContext.Provider>
  );
};

export default HabitProvider;
