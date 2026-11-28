import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";
import HabitForm from "../components/HabitForm";

const Habits = () => {
    const {habits } = useContext(HabitContext);
    

   
  return (
    <div>
      <HabitForm/>
       

       
    </div>
  )
}

export default Habits