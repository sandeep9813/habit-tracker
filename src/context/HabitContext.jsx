import { createContext, useState } from "react";

export const HabitContext = createContext();

const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);

  return (
    <HabitContext.Provider value={{ habits }}>
     {children}
    </HabitContext.Provider>
  );
};

export default HabitProvider;
