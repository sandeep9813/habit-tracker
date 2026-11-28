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

  const deleteHabit = (id) =>{
    setHabits((prev)=>
    prev.filter((item)=> item.id !== id))
  }

  return (
    <HabitContext.Provider value={{ habits,addHabit,deleteHabit }}>
     {children}
    </HabitContext.Provider>
  );
};

export default HabitProvider;
