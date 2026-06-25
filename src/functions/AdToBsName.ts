import adToBs from "./AdToBs";
import { splitDate } from "../utils/date";

export default function adToBsName(adDate: string): string {
    let bsDate = adToBs(adDate);

    if (!bsDate) {
        throw new Error('Invalid Date');
    }

    // Ensure bsDate is a string (adToBs returns string when format=true by default)
    const bsDateStr = typeof bsDate === 'string' ? bsDate : `${bsDate.currentYear}-${bsDate.currentMonth}-${bsDate.currentDay}`;

    // const NEPALI_MONTHS = [
    //     'बैशाख', 'जेष्ठ', 'आषाढ', 'श्रावण', 'भाद्र', 'आश्विन',
    //     'कार्तिक', 'मंसिर', 'पौष', 'माघ', 'फाल्गुन', 'चैत्र'
    // ];
    const NEPALI_MONTHS_ENG = [
        'Baishak', 'Jestha' , 'Ashad' , 'Shrawan' , 'Bhadra' , 'Ashwin' ,
        'Kartik' , 'Mangsir' , 'Poush' , 'Magh' , 'Falgun' , 'Chaitra'
    ];

    // Split bsDate (format: "YYYY-MM-DD")
    const [year, month, day] = splitDate(bsDateStr);

    // Validate month range
    if (month < 1 || month > 12) {
        throw new Error('Invalid month');
    }

    // Get Nepali month name (month is 1-12, array index is 0-11)
    const nepaliMonthName = NEPALI_MONTHS_ENG[month - 1];

    // Return formatted date with Nepali month name
    // Format: "YYYY बैशाख DD" (e.g., "2081 बैशाख 15")
    return `${year} ${nepaliMonthName} ${day}`;
}