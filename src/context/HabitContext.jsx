import { createContext, useEffect, useState } from "react";

export const HabitContext = createContext();

const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState(()=>{
    const savedHabit = JSON.parse(localStorage.getItem('habits'));
    if(!savedHabit) return []

    return savedHabit;
  });

  const addHabit = (title) => {
    setHabits((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        completedDates: [],
        createdAt: new Date().toISOString().split("T")[0],
      },
    ]);
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((item) => item.id !== id));
  };
  const toggleHabit = (id) => {
    const today = new Date().toISOString().split("T")[0];
    setHabits((prev) => {
     return prev.map((habit) => {
        if (habit.id === id) {
          const isCompleted = habit.completedDates.includes(today);

          const updatedDates = isCompleted
            ? 
                habit.completedDates.filter((date) => date !== today)
              
            : [...habit.completedDates, today];

          return { ...habit, completedDates: updatedDates };
        }
        return habit;
       
      });
    
    });
  };

  useEffect(()=>{
    localStorage.setItem('habits',JSON.stringify(habits))
  },[habits])

  return (
    <HabitContext.Provider value={{ habits, addHabit, deleteHabit,toggleHabit }}>
      {children}
    </HabitContext.Provider>
  );
};

export default HabitProvider;
