exports.convertDateFormat = (date)=>{
    const temp_arr = date.split("/");
  
    const dd = temp_arr[0];
    const mm = temp_arr[1];
    const yyyy = temp_arr[2];
  
    let nth;
  
    if (dd > 3 && dd < 21) {
      nth = `${parseInt(dd)}th`;
    } else if (dd.slice(-1) == 1) {
      nth = `${parseInt(dd)}st`;
    } else if (dd.slice(-1) == 2) {
      nth = `${parseInt(dd)}nd`;
    } else if (dd.slice(-1) == 3) {
      nth = `${parseInt(dd)}rd`;
    } else {
      nth = `${parseInt(dd)}th`;
    }
  
    let month;
  
    switch (mm) {
      case "01":
        month = "January";
        break;
      case "02":
        month = "February";
        break;
      case "03":
        month = "March";
        break;
      case "04":
        month = "April";
        break;
      case "05":
        month = "May";
        break;
      case "06":
        month = "June";
        break;
      case "07":
        month = "July";
        break;
      case "08":
        month = "August";
        break;
      case "09":
        month = "September";
        break;
      case "10":
        month = "October";
        break;
      case "11":
        month = "November";
        break;
      case "12":
        month = "December";
    }
  
    return `${nth} ${month}, ${yyyy}`;
  }