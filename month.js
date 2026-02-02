let d = 400;

const years = Math.floor(d / 365);
const remainingDaysAfterYears = d % 365;
const months = Math.floor(remainingDaysAfterYears / 30);
const days = remainingDaysAfterYears % 30;

console.log(`${years} years, ${months} months ${days} days`);

