

exports.getISTTime = (date) => {

    date.setHours(date.getHours() + 5);
    date.setMinutes(date.getMinutes() + 30);

    let currentTimestamp =  date.toISOString();

    let timestampDate = currentTimestamp.slice(0, 10);
    let currentHour = currentTimestamp.slice(11,13);
    let currentMinute = currentTimestamp.slice(14,16);
    let currentSecond = currentTimestamp.slice(17,19);

    let time = currentHour+":"+currentMinute+":"+currentSecond;
    let timestampInIST = timestampDate + ' ' + time;

    return timestampInIST;
}