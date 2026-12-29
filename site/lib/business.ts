import business from "../data/business.json";

const days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const clock = (time: string) => time.replace(/^0/, "");

/** Opening hours with neighbouring days that match joined together. */
export function openingHours(): { days: string; time: string }[] {
  const groups: { first: number; last: number; time: string }[] = [];
  days.forEach((day, i) => {
    const time = business.hours[day].map(([from, to]) => `${clock(from)} to ${clock(to)}`).join(", ");
    const previous = groups.at(-1);
    if (previous?.time === time) previous.last = i;
    else groups.push({ first: i, last: i, time });
  });
  return groups.map(({ first, last, time }) => ({
    days: first === last ? names[first] : `${names[first]} to ${names[last]}`,
    time,
  }));
}

export function checkedOn(): string {
  return new Date(`${business.checked_on}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).replaceAll(" ", "\u00a0"); // so the date never breaks across two lines
}

export { business };
