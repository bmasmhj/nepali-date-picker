interface BSArray {
	[year: number]: [year: number, ...days: number[]];
}

interface currentDate {
	currentYear: number;
	currentMonth: number;
	currentDay: number;
}

interface date {
	year: number;
	month: number;
	day: number;
}

interface DateFilterType {
    date_range : string,
    showTimeRange : boolean,
    start_date : string | null,
    range_date : [string | null, string | null],
    time_range : [string | null, string | null],
}

export type { BSArray, currentDate, date , DateFilterType};
