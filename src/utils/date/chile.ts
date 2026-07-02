const CHILE_TIME_ZONE = "America/Santiago";

type DateParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

function getPartsInTimeZone(date: Date, timeZone: string): DateParts {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    year: value("year"),
    month: value("month"),
    day: value("day"),
    hour: value("hour"),
    minute: value("minute"),
  };
}

export function chileLocalDateTimeToUtc(value: string): Date | null {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/);
  if (!match) return null;

  const desired: DateParts = {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
  };

  const desiredAsUtc = Date.UTC(
    desired.year,
    desired.month - 1,
    desired.day,
    desired.hour,
    desired.minute,
  );

  let guess = desiredAsUtc;

  for (let iteration = 0; iteration < 4; iteration += 1) {
    const current = getPartsInTimeZone(new Date(guess), CHILE_TIME_ZONE);
    const currentAsUtc = Date.UTC(
      current.year,
      current.month - 1,
      current.day,
      current.hour,
      current.minute,
    );
    guess += desiredAsUtc - currentAsUtc;
  }

  const result = new Date(guess);
  const verified = getPartsInTimeZone(result, CHILE_TIME_ZONE);
  const isExact = Object.keys(desired).every(
    (key) => verified[key as keyof DateParts] === desired[key as keyof DateParts],
  );

  return isExact ? result : null;
}

export function formatChileDateTime(value: string) {
  return new Intl.DateTimeFormat("es-CL", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: CHILE_TIME_ZONE,
  }).format(new Date(value));
}
