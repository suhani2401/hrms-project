async function validatePrevDate() {
  let todayDate = new Date();
  console.log(todayDate);
  // todayDate.setHours(0, 0, 0, 0);
  
  let todayDateYear = todayDate.getFullYear();
  let todayDateMonth = todayDate.getMonth();
  let todayDateDate = todayDate.getDate();
  console.log(todayDate);
  // let selectedDay = req.body.leave_date;
  let selectedDay = new Date("2025-04-29T18:30:00.000Z");
  console.log(typeof(selectedDay));
  selectedDay.setHours(0, 0, 0, 0);
  let seletedYear = selectedDay.getFullYear();
  let seletedMonth = selectedDay.getMonth();
  let seletedDate = selectedDay.getDate();
  console.log(seletedDate); 

}
validatePrevDate();
 