import { tz } from "@date-fns/tz"

// The agency works in Dubai, so every date and time is shown and picked in
// Dubai time, wherever the user is. The database stores UTC.
export const DUBAI = "Asia/Dubai"

// For date-fns functions: isToday(date, { in: inDubai })
export const inDubai = tz(DUBAI)
