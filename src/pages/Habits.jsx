import { useContext } from "react";
import { HabitContext } from "../context/HabitContext";
import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

const Habits = () => {
    const {habits } = useContext(HabitContext);
    

   
  return (
    <div>
      <HabitForm/>
      <HabitList habits ={habits}/>
       

       
    </div>
  )
}

export default Habits