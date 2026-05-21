// Utility function for padding numbers
const padLeft = (number: number, base: number = 10, chr: string = "0"): string => {
  const len = String(base).length - String(number).length + 1;
  return len > 0 ? new Array(len).join(chr) + number : String(number);
};

// Function to return a date in "YYYY-MM-DD" format (UTC)
export const setServerDate = (date: string): string => {
  if (!date) return ""; // Handle empty input

  // Parse the date string (MM-DD-YYYY) into a Date object
  const parts = date.split("-");
  if (parts.length !== 3) return "";

  const [monthStr, dayStr, yearStr] = parts;
  const year = parseInt(yearStr, 10);
  const month = parseInt(monthStr, 10);
  const day = parseInt(dayStr, 10);

  if (isNaN(year) || isNaN(month) || isNaN(day)) return "";

  // Create date object using local time to match the input structure
  const d = new Date(year, month - 1, day);

  if (isNaN(d.getTime())) return ""; // Handle invalid date

  // Format the date as yyyy-MM-dd
  return `${d.getFullYear()}-${padLeft(d.getMonth() + 1)}-${padLeft(d.getDate())}`;
};

// Function to return a short date in "MM-DD-YYYY" format (UTC)
export const getshortdate = (x: Date | string): string => {
  let dateString: string;

  if (x instanceof Date) {
    // If x is a Date object, convert it to an ISO string
    dateString = x.toISOString();
  } else if (typeof x === "string") {
    dateString = x;
  } else {
    return "";
  }

  // Parse the date string manually to avoid timezone issues
  // Expected format: "YYYY-MM-DD..." or "2025-01-07T00:00:00.000000Z"
  const dateMainPart = dateString.split("T")[0]; 
  const dateParts = dateMainPart.split("-");

  if (dateParts.length !== 3) return "";

  const year = parseInt(dateParts[0], 10);
  const month = parseInt(dateParts[1], 10);
  const day = parseInt(dateParts[2], 10);

  // Create a date object (this will still be in the local timezone, but we're only using the parsed values)
  const d = new Date(Date.UTC(year, month - 1, day)); 

  if (isNaN(d.getTime())) return ""; // Handle invalid date

  // Return the date in the desired format (MM-DD-YYYY)
  return (
    padLeft(month) + "-" + padLeft(day) + "-" + year
  );
};

// Function to return a date and time in "MM-DD-YYYY HH:mm" format (UTC)
export const getdate = (x: Date | string): string => {
  let d: Date;
  if (!(x instanceof Date)) {
    d = new Date(x);
  } else {
    d = x;
  }

  if (isNaN(d.getTime())) return ""; // Handle invalid date

  return (
    padLeft(d.getUTCMonth() + 1) +
    "-" +
    padLeft(d.getUTCDate()) +
    "-" +
    d.getUTCFullYear() +
    " " +
    padLeft(d.getUTCHours()) +
    ":" +
    padLeft(d.getUTCMinutes())
  );
};

export function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export function checkpermission(permissionArray: string[], permission: string): boolean {
  if (!permissionArray) return false;
  return permissionArray.filter((e) => e === permission).length > 0;
}