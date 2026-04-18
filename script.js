function calculateAge(dobValue) {
  var today = new Date();
  var birthDate = new Date(dobValue);

  // Future date check
  if (birthDate > today) {
    return { error: "Date of birth cannot be in the future." };
  }

  var years  = today.getFullYear() - birthDate.getFullYear();
  var months = today.getMonth()    - birthDate.getMonth();
  var days   = today.getDate()     - birthDate.getDate();

  // Adjust days
  if (days < 0) {
    months--;
    var prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  // Adjust months
  if (months < 0) {
    years--;
    months += 12;
  }

  // Total months and days
  var totalMonths = years * 12 + months;
  var totalDays   = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));

  // Formatted birth date  e.g. "15 March 1998"
  var monthNames = ["January","February","March","April","May","June",
                    "July","August","September","October","November","December"];
  var formatted  = birthDate.getDate() + " " +
                   monthNames[birthDate.getMonth()] + " " +
                   birthDate.getFullYear();

  return {
    years:       years,
    totalMonths: totalMonths.toLocaleString(),
    totalDays:   totalDays.toLocaleString(),
    formatted:   formatted
  };
}