import moment from 'moment-timezone'
import adToBs from './AdToBs'

const timeZone = 'Asia/Kathmandu'
const timeStamp = () => {
    return moment().tz(timeZone).format('YYYY-MM-DD HH:mm:ss')
}

const nepaliTimeStamp = () => {
    return adToBs(timeStamp())
}

function getFromToByRange(
    rng: string, // range
    from: string, // start date
    to: string, // end date
    withtime: string, // whether to consider time
    start_time: string, // start time
    end_time: string, // end time
) {
    let ranges = [
        { label: 'Today', value: 'today', subtract: 0, subtract2: 0 },
        { label: 'Yesterday', value: 'yesterday', subtract: 1, subtract2: 1 },
        { label: 'This Week', value: 'this_week', subtract: 7, subtract2: 0 },
        { label: 'Last Week', value: 'last_week', subtract: 14, subtract2: 7 },
        {
            label: 'This Month',
            value: 'this_month',
            subtract: 30,
            subtract2: 1,
        },
        {
            label: 'Last Month',
            value: 'last_month',
            subtract: 60,
            subtract2: 30,
        },
        { label: 'This Year', value: 'this_year', subtract: 365 },
        { label: 'Custom Date', value: 'customdate' },
        { label: 'Custom Range', value: 'customrange' },
    ]

    let rfrom = ''
    let rto = ''
    let range = ranges.find(r => r.value == rng)
    let today = new Date(timeStamp())
    if (range) {
        if (range.value == 'customdate') {
            rfrom = moment(from).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(from).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'customrange') {
            rfrom = moment(from).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(to).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value === 'this_week') {
            const today = new Date()

            // Sunday = 0, Monday = 1 ...
            const day = today.getDay()

            // Start of week (Sunday)
            const thisWeekStart = new Date(today)
            thisWeekStart.setDate(today.getDate() - day)
            thisWeekStart.setHours(0, 0, 0, 0)

            // End = now (or you can set Saturday 23:59:59 if needed)
            const thisWeekEnd = new Date(today)

            rfrom = moment(thisWeekStart).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(thisWeekEnd).format('YYYY-MM-DD HH:mm:ss')

            console.log({
                thisWeekStart,
                rfrom,
                rto,
            })
            }
 else if (range.value == 'last_week') {
            // getting last week range ( if today is 2021-09-12 , then last week is 2021-08-30 to 2021-09-05)
            const day = today.getDay()
            
            // Calculate start of current week (Sunday = start of week, matching this_week logic)
            const currentWeekStart = new Date(today)
            currentWeekStart.setDate(today.getDate() - day) // If Sunday (0), no change. If Monday (1), go back 1 day, etc.
            currentWeekStart.setHours(0, 0, 0, 0)
            
            // Last week end is the day before current week starts (Saturday)
            const lastWeekEnd = new Date(currentWeekStart)
            lastWeekEnd.setDate(currentWeekStart.getDate() - 1)
            
            // Last week start is 6 days before last week end (Sunday to Saturday = 7 days)
            const lastWeekStart = new Date(lastWeekEnd)
            lastWeekStart.setDate(lastWeekEnd.getDate() - 6)
            
            rfrom = moment(lastWeekStart).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(lastWeekEnd).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'last_month') {
            // getting last month range ( if today is 2021-09-12 , then last month is 2021-08-01 to 2021-08-31)
            // get month of today
            let month = today.getMonth()
            let year = today.getFullYear()
            let lastMonth = month - 1
            if (month == 0) {
                lastMonth = 11
                year = year - 1
            }
            let lastMonthStart = new Date(year, lastMonth, 1)
            let lastMonthEnd = new Date(year, lastMonth + 1, 0)
            rfrom = moment(lastMonthStart).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(lastMonthEnd).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'this_month') {
            // getting this month range ( if today is 2021-09-12 , then this month is 2021-09-01 to 2021-09-12)
            let month = today.getMonth()
            let year = today.getFullYear()
            let thisMonthStart = new Date(year, month, 1)
            rfrom = moment(thisMonthStart).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(today).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'this_year') {
            // getting this year range ( if today is 2021-09-12 , then this year is 2021-01-01 to 2021-09-12)
            let year = today.getFullYear()
            let thisYearStart = new Date(year, 0, 1)
            rfrom = moment(thisYearStart).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(today).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'today') {
            // getting today range ( if today is 2021-09-12 , then today is 2021-09-12 to 2021-09-12)
            rfrom = moment(today).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(today).format('YYYY-MM-DD HH:mm:ss')
        } else if (range.value == 'yesterday') {
            // getting yesterday range ( if today is 2021-09-12 , then yesterday is 2021-09-11 to 2021-09-11)
            let yesterday = new Date(today)
            yesterday.setDate(today.getDate() - 1)
            rfrom = moment(yesterday).format('YYYY-MM-DD HH:mm:ss')
            rto = moment(yesterday).format('YYYY-MM-DD HH:mm:ss')
        }
    }
    // reset hours, minutes, seconds and milliseconds in from to 00:00:00 and to to 23:59:59
    rfrom = moment(rfrom).startOf('day').format('YYYY-MM-DD HH:mm:ss')
    rto = moment(rto).endOf('day').format('YYYY-MM-DD HH:mm:ss')

    if (withtime) {
        // change the time to the given time
        if (start_time) {
            rfrom = moment(rfrom)
                .set('hour', parseInt(start_time.split(':')[0]))
                .set('minute', parseInt(start_time.split(':')[1]))
                .format('YYYY-MM-DD HH:mm:ss')
        }
        if (end_time) {
            rto = moment(rto)
                .set('hour', parseInt(end_time.split(':')[0]))
                .set('minute', parseInt(end_time.split(':')[1]))
                .format('YYYY-MM-DD HH:mm:ss')
        }
    }

    // console.log('rfrom', rfrom, 'rto', rto)
    return { from: rfrom, to: rto }
}

export { timeStamp, getFromToByRange , nepaliTimeStamp }
