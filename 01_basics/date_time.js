let myDate= new Date();
console.log(myDate); // Current date and time
console.log(myDate.toString()); // String representation of the date
console.log(myDate.toDateString()); // Date in a human-readable format
console.log(myDate.toISOString()); // ISO format of the date
console.log(myDate.getFullYear()); // Current year
console.log(myDate.getMonth() + 1); // Current month (0-11, so +1 for human-readable)
console.log(myDate.getDate()); // Current day of the month
console.log(myDate.getHours()); // Current hour (0-23)
console.log(myDate.getMinutes()); // Current minutes (0-59)
console.log(myDate.getSeconds()); // Current seconds (0-59)
console.log(myDate.getMilliseconds()); // Current milliseconds (0-999)
console.log(myDate.getTime()); // Timestamp in milliseconds since January 1, 1970
console.log(myDate.getDay()); // Day of the week (0-6, where 0 is
// Sunday)
console.log(myDate.getTimezoneOffset()); // Timezone offset in minutes
console.log(myDate.toLocaleDateString()); // Date in locale-specific format
console.log(myDate.toLocaleTimeString()); // Time in locale-specific format
console.log(myDate.toLocaleString()); // Date and time in locale-specific format

console.log(myDate.setFullYear(2025)); // Set year to 2025 and return timestamp
console.log(myDate.setMonth(11)); // Set month to December (0-11) and return timestamp
console.log(myDate.setDate(25)); // Set day of the month to 25 and return timestamp
console.log(myDate.setHours(10)); // Set hour to 10 AM and return timestamp
console.log(Math.floor(myDate.getTime() / 1000)); // Convert timestamp to seconds
