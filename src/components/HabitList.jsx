import HabitCard from "./HabitCard";



const HabitList = ({habits}) => {


  
  return (
   <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {habits.map((habit) => (
    <HabitCard key={habit.id} habit={habit} />
  ))}
</div>
  )
}

export default HabitList