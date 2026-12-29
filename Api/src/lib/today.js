export function today() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0"); //getMonth() returns a number from 0 to 11 so we add 1 to get the correct month number and pad it with a leading zero if necessary
  const day = String(d.getDate()).padStart(2, "0"); //getDate() returns a number from 1 to 31 so we don't need to add 1 and can pad it with a leading zero if necessary

  return `${d.getFullYear()}-${month}-${day}`;
}
