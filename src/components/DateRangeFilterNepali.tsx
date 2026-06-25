import { DateFilterType } from '../types/interfaces';
import { getFromToByRange } from '../functions/dateTime';
import { useEffect, useState } from 'react';
import moment from 'moment-timezone';
import { BS } from '../helper/config';
import adToBs from '../functions/AdToBs';
import bsToAd from '../functions/BsToAd';
import NepaliDateRangePicker from './NepaliDateRangePicker';
import NepaliDatePicker from './NepaliDatePicker';
import { Select } from './mantine';
interface DateRangeFilterProps {
    value: any;
    onChange: (value: [string | null, string | null]) => void;
    onPageReset?: () => void;
    className?: string;
    label?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

export default function DateRangeFilterNepali({
    value,
    onChange,
    onPageReset,
    className = '',
    label = 'Date Range',
    size = 'md',
}: DateRangeFilterProps) {
    const dateRangeOptions = [
        { label: 'Today', value: 'today' },
        { label: 'Yesterday', value: 'yesterday' },
        { label: 'This Week', value: 'this_week' },
        { label: 'Last Week', value: 'last_week' },
        { label: 'This Month', value: 'this_month' },
        { label: 'Last Month', value: 'last_month' },
        { label: 'This Year', value: 'this_year' },
        { label: 'Custom Date', value: 'customdate' },
        { label: 'Custom Range', value: 'customrange' },
    ];


    const [ dateFrom, setDateForm ] = useState<DateFilterType>({
            date_range: 'today',
            showTimeRange : false,
            start_date : null,
            range_date: [moment().format('YYYY-MM-DD'), moment().format('YYYY-MM-DD')],
            time_range: [null, null],
    })

  
    function handleDateRangeChange(value: string) {
        if (onPageReset) {
            onPageReset();
        }
        if(value == 'today' || value == 'yesterday' || value == 'this_week' || value == 'last_week'){
            let finalVal = getFromToByRange(value , '', '', '', '', '');
             setDateForm({
                date_range: value,
                start_date: null,
                showTimeRange : ( value === 'today' || value ===  'yesterday' ) ? true : false,
                range_date: [null, null],
                time_range: [null, null],
            })    
            if(onChange){
                onChange([finalVal.from, finalVal.to])
            }      
        }

        else if(value == 'this_month' || value == 'last_month'){
            let finalVal = getFromToByRange(value , '', '', '', '', '');
            let dateOnlyFrom = moment(finalVal.from).format('YYYY-MM-DD')
            let bsVal = adToBs(dateOnlyFrom) as string;
            let split = bsVal.split('-')
            let fadVal = bsToAd(`${split[0]}-${split[1]}-1`);
            let lastDate = BS[parseInt(split[0]) as number][parseInt(split[1]) as number]
            let nepaliLast = `${split[0]}-${split[1]}-${lastDate}`
            let sadVal = bsToAd(nepaliLast)
            setDateForm({
                ...dateFrom,
                date_range: value,
                range_date: [fadVal, sadVal],
                showTimeRange : false,
                time_range: [null, null],
            })

        }
        else if (value == 'this_year'){
            let finalVal = getFromToByRange(value , '', '', '', '', '');
            let dateOnlyFrom = moment(finalVal.from).format('YYYY-MM-DD')
            let bsVal = adToBs(dateOnlyFrom) as string;
            let split = bsVal.split('-')
            let fadVal = bsToAd(`${split[0]}-1-1`);
            let lastDate = BS[parseInt(split[0]) as number][12]
            let nepaliLast = `${split[0]}-12-${lastDate}`
            let sadVal = bsToAd(nepaliLast)
            setDateForm({
                ...dateFrom,
                date_range: value,
                range_date: [fadVal, sadVal],
                showTimeRange : false,
                time_range: [null, null],
            })
            if(onChange){
                onChange([fadVal, sadVal])
            }
        }
        else{
            setDateForm({
                ...dateFrom,    
                date_range: value,
                range_date: [null, null],
                showTimeRange : value === 'customdate' ? true : false,
                time_range: [null, null],
            })
        }
    }

    function handleStartDateChange(value: string | null) {
        if (onPageReset) {
            onPageReset();
        }
        // setFilter({ ...filter, start_date: value });

        if(!value){
            return;
        }
        // get ad
        if(onChange){
            onChange([value , value])
        }
        let adDate = bsToAd(value)
       
        let finalVal = getFromToByRange('customdate' ,  adDate , '', '', '', '');
        setDateForm({
            ...dateFrom,
            date_range: 'customdate',
            start_date: value,
            showTimeRange : true,
            range_date : [finalVal.from ? finalVal.from : null, finalVal.to ? finalVal.to : null],
            time_range : [null , null],
        })
    }

    function handleRangeDateChange(value: [string | null, string | null]) {
        if (onPageReset) {
            onPageReset();
        }
        let vals = [
            bsToAd(value[0] as string),
            bsToAd(value[1] as string),
        ]
        setDateForm({
            ...dateFrom,
            start_date: null,
            date_range: 'customrange',
            range_date: value, 
            showTimeRange : false,
            time_range : [null , null],
        })

        let finalVal = getFromToByRange('customrange' , vals[0] ? vals[0] : '', vals[1] ? vals[1] : '', '', '', '');
        setDateForm({
            ...dateFrom,
            range_date: value,
        })
    }

    function handleTimeChange(index: 0 | 1, value: string) {
        if (onPageReset) {
            onPageReset();
        }
        const newTimeRange: [string | null, string | null] = [...dateFrom.time_range];

        newTimeRange[1] = dateFrom.time_range[1]
        newTimeRange[0] = dateFrom.time_range[0]

        newTimeRange[index] = value;
        let finalVal = getFromToByRange(
            dateFrom.date_range , 
            dateFrom.range_date[0] ? (dateFrom.range_date[0] as unknown as Date)?.toISOString() : '' , 
            dateFrom.range_date[1] ? (dateFrom.range_date[1] as unknown as Date).toISOString() : '',
            'true',
            newTimeRange[0] || '', 
            newTimeRange[1] || ''
        )
        setDateForm({
            ...dateFrom,
            time_range : [ newTimeRange[0] , newTimeRange[1]],
        })

    }

    return (
        <div className={`nepalidpck-daterangefilter-wrapper ${className}`}>
            <Select
                data={dateRangeOptions}
                placeholder="Date Range"
                size={size}
                value={dateFrom.date_range}
                label={label}
                className="nepalidpck-daterangefilter-select"
                onChange={(e) => handleDateRangeChange(e as string)}
            />

           
            {dateFrom.date_range === 'customdate' && (
                <NepaliDatePicker
                    size={size}
                    className="nepalidpck-daterangefilter-datepicker"
                    label="Pick date"
                    placeholder="Pick date"
                    value={dateFrom.start_date as string | null}
                    onChange={handleStartDateChange}
                />
            )}
            {dateFrom.date_range === 'customrange' && (
               <NepaliDateRangePicker
               value={dateFrom.range_date as [string | null, string | null]}
               onChange={(value: [string | null, string | null]) => handleRangeDateChange(value as [string | null, string | null])}
                />
            )} 

            {dateFrom.showTimeRange && (
                <div className="nepalidpck-daterangefilter-time-wrapper">
                    <TimeInput
                        label="From"
                        value={dateFrom.time_range[0]}
                        onChange={(val) => handleTimeChange(0, val)}
                    />
                    <TimeInput
                        label="To"
                        value={dateFrom.time_range[1]}
                        onChange={(val) => handleTimeChange(1, val)}
                    />
                </div>
            )}
        </div>
    );
}

function TimeInput({
    label,
    value,
    onChange,
}: {
    label: string;
    value: string | null;
    onChange: (val: string) => void;
}) {
    return (
        <div className="nepalidpck-timeinput-wrapper">
            <label className="nepalidpck-timeinput-label">{label}</label>
            <input
                type="time"
                value={value ?? ''}
                className="nepalidpck-timeinput-input"
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}