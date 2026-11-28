const calculateStreak = (completedDates) => {
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayString = yesterday.toISOString().split("T")[0]

  const startDate = completedDates.includes(today) ? today : yesterdayString;
let currentDate = new Date(startDate);

  let streak = 0;

  while(true){
    const currentDateString = currentDate.toISOString().split("T")[0];
     if (!completedDates.includes(currentDateString)) {
    break;
  }
    streak++;
    currentDate.setDate(currentDate.getDate()-1)
  }

  return streak
};


export default calculateStreak;