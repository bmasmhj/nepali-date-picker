import { useState, useEffect, useRef } from 'react';
import { BS } from '../helper/config';
import bsToAd from '../functions/BsToAd';
import { splitDate } from '../utils/date';
import todayDate from '../helper/today';
import { Popover, TextInput, ActionIcon, Button } from './mantine';
import { IconX, IconCalendar, IconChevronLeft, IconChevronRight } from './mantine';

export interface NepaliDateRangePickerProps {
    value?: [string | null, string | null]; // [startDate, endDate] in format "YYYY-MM-DD" (BS)
    onChange?: (value: [string | null, string | null]) => void;
    placeholder?: string;
    returnType ?: 'ad' | 'bs';
    label?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    clearable?: boolean;
    minDate?: string; // BS date format
    maxDate?: string; // BS date format
}

const NEPALI_MONTHS = [
    'बैशाख', 'जेष्ठ', 'आषाढ', 'श्रावण', 'भाद्र', 'आश्विन',
    'कार्तिक', 'मंसिर', 'पौष', 'माघ', 'फाल्गुन', 'चैत्र'
];

const NEPALI_WEEKDAYS = ['आ', 'सो', 'मं', 'बु', 'बि', 'शु', 'श'];

export default function NepaliDateRangePicker({
    value = [null, null],
    onChange,
    placeholder = 'Pick dates range',
    label,
    size = 'md',
    className = '',
    clearable = true,
    minDate,
    maxDate,
}: NepaliDateRangePickerProps) {
    const [opened, setOpened] = useState(false);
    const inputId = `nepalidpck-daterangepicker-input-${Math.random().toString(36).substring(2, 15)}`;
    const [currentYear, setCurrentYear] = useState(() => {
        const today = todayDate();
        return today.currentYear;
    });
    const [currentMonth, setCurrentMonth] = useState(() => {
        const today = todayDate();
        return today.currentMonth;
    });
    const [selectedStart, setSelectedStart] = useState<string | null>(value[0]);
    const [selectedEnd, setSelectedEnd] = useState<string | null>(value[1]);
    const [hoverDate, setHoverDate] = useState<string | null>(null);
    const isSelectingStart = useRef(true);

    useEffect(() => {
        setSelectedStart(value[0]);
        setSelectedEnd(value[1]);
    }, [value]);

    const formatDisplayDate = (date: string | null): string => {
        if (!date) return '';
        const [year, month, day] = splitDate(date);
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    };

    const getDisplayText = (): string => {
        if (selectedStart && selectedEnd) {
            return `${formatDisplayDate(selectedStart)} - ${formatDisplayDate(selectedEnd)}`;
        }
        if (selectedStart) {
            return `${formatDisplayDate(selectedStart)} - ...`;
        }
        return placeholder;
    };

    const getDaysInMonth = (year: number, month: number): number => {
        return BS[year]?.[month] || 0;
    };

    const getFirstDayOfMonth = (year: number, month: number): number => {
        try {
            // Convert first day of BS month to AD to get weekday
            const bsDateStr = `${year}-${month}-1`;
            const adDateStr = bsToAd(bsDateStr);
            const adDate = new Date(adDateStr);
            // Get day of week (0 = Sunday, 1 = Monday, etc.)
            // Adjust to match Nepali calendar (Sunday = 0, Monday = 1, etc.)
            let dayOfWeek = adDate.getDay();
            // Convert to Nepali weekday format (आ = 0, सो = 1, etc.)
            return dayOfWeek;
        } catch (error) {
            // Fallback calculation
            return (year * 365 + month * 30) % 7;
        }
    };

    const handleDateClick = (day: number) => {
        const dateStr = `${currentYear}-${currentMonth}-${day}`;
        
        if (!selectedStart || (selectedStart && selectedEnd)) {
            // Start new selection
            setSelectedStart(dateStr);
            setSelectedEnd(null);
            isSelectingStart.current = false;
        } else if (selectedStart && !selectedEnd) {
            // Selecting end date
            const [startYear, startMonth, startDay] = splitDate(selectedStart);
            const startDateNum = startYear * 10000 + startMonth * 100 + startDay;
            const endDateNum = currentYear * 10000 + currentMonth * 100 + day;
            
            if (endDateNum < startDateNum) {
                // If end is before start, swap them
                setSelectedEnd(selectedStart);
                setSelectedStart(dateStr);
                if (onChange) {
                    onChange([selectedStart, dateStr]);
                }
            } else {
                setSelectedEnd(dateStr);
                if (onChange) {
                    onChange([selectedStart, dateStr]);
                }
            }
            isSelectingStart.current = true;
            // Close popover after selecting range
            setTimeout(() => {
                setOpened(false);
            }, 100);
        }
    };

    const handleClear = () => {
        setSelectedStart(null);
        setSelectedEnd(null);
        isSelectingStart.current = true;
        if (onChange) {
            onChange([null, null]);
        }
    };

    const isDateInRange = (day: number): boolean => {
        if (!selectedStart) return false;
        const [startYear, startMonth, startDay] = splitDate(selectedStart);
        const startDateNum = startYear * 10000 + startMonth * 100 + startDay;
        const currentDateNum = currentYear * 10000 + currentMonth * 100 + day;
        
        if (selectedEnd) {
            const [endYear, endMonth, endDay] = splitDate(selectedEnd);
            const endDateNum = endYear * 10000 + endMonth * 100 + endDay;
            const minDate = Math.min(startDateNum, endDateNum);
            const maxDate = Math.max(startDateNum, endDateNum);
            return currentDateNum >= minDate && currentDateNum <= maxDate && !isDateSelected(day);
        }
        
        if (hoverDate && !selectedEnd) {
            const [hoverYear, hoverMonth, hoverDay] = splitDate(hoverDate);
            const hoverDateNum = hoverYear * 10000 + hoverMonth * 100 + hoverDay;
            const minDate = Math.min(startDateNum, hoverDateNum);
            const maxDate = Math.max(startDateNum, hoverDateNum);
            return currentDateNum >= minDate && currentDateNum <= maxDate && !isDateSelected(day);
        }
        
        return false;
    };

    const isDateSelected = (day: number): boolean => {
        const dateStr = `${currentYear}-${currentMonth}-${day}`;
        return dateStr === selectedStart || dateStr === selectedEnd;
    };

    const isDateDisabled = (day: number): boolean => {
        
        if (minDate) {
            const [minYear, minMonth, minDay] = splitDate(minDate);
            const minDateNum = minYear * 10000 + minMonth * 100 + minDay;
            const currentDateNum = currentYear * 10000 + currentMonth * 100 + day;
            if (currentDateNum < minDateNum) return true;
        }
        
        if (maxDate) {
            const [maxYear, maxMonth, maxDay] = splitDate(maxDate);
            const maxDateNum = maxYear * 10000 + maxMonth * 100 + maxDay;
            const currentDateNum = currentYear * 10000 + currentMonth * 100 + day;
            if (currentDateNum > maxDateNum) return true;
        }
        
        return false;
    };

    const handlePreviousMonth = () => {
        if (currentMonth === 1) {
            setCurrentMonth(12);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (currentMonth === 12) {
            setCurrentMonth(1);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const handlePreviousYear = () => {
        setCurrentYear(currentYear - 1);
    };

    const handleNextYear = () => {
        setCurrentYear(currentYear + 1);
    };

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <Popover
            opened={opened}
            onChange={setOpened}
            position="bottom-start"
            withArrow
            shadow="md"
        >
            <Popover.Target>
                <div className={`nepalidpck-daterangepicker-wrapper ${className}`}>
                    <TextInput
                        readOnly
                        id={inputId}
                        value={getDisplayText()}
                        placeholder={placeholder}
                        label={label}
                        size={size}
                        rightSection={
                            <div className="nepalidpck-daterangepicker-icons">
                                {clearable && (selectedStart || selectedEnd) && (
                                    <ActionIcon
                                        size="sm"
                                        variant="transparent"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleClear();
                                        }}
                                    >
                                        <IconX size={16} />
                                    </ActionIcon>
                                )}
                                <label htmlFor={inputId}>
                                    <IconCalendar size={18} />
                                </label>
                            </div>
                        }
                        onClick={() => setOpened(!opened)}
                        className="nepalidpck-cursor-pointer"
                    />
                </div>
            </Popover.Target>

            <Popover.Dropdown>
                <div className="nepalidpck-daterangepicker-calendar">
                    {/* Header */}
                    <div className="nepalidpck-daterangepicker-header">
                        <div className="nepalidpck-daterangepicker-nav-left">
                            <ActionIcon
                                size="sm"
                                variant="subtle"
                                onClick={handlePreviousYear}
                                // disabled={minDate && currentYear <= splitDate(minDate)[0]}
                            >
                                <IconChevronLeft size={16} />
                            </ActionIcon>
                            <ActionIcon
                                size="sm"
                                variant="subtle"
                                onClick={handlePreviousMonth}
                            >
                                <IconChevronLeft size={16} />
                            </ActionIcon>
                        </div>
                        
                        <div className="nepalidpck-daterangepicker-month-year">
                            <div>
                                {NEPALI_MONTHS[currentMonth - 1]} {currentYear}
                            </div>
                        </div>
                        
                        <div className="nepalidpck-daterangepicker-nav-right">
                            <ActionIcon
                                size="sm"
                                variant="subtle"
                                onClick={handleNextMonth}
                            >
                                <IconChevronRight size={16} />
                            </ActionIcon>
                            <ActionIcon
                                size="sm"
                                variant="subtle"
                                onClick={handleNextYear}
                                // disabled={maxDate && currentYear >= splitDate(maxDate)[0]}
                            >
                                <IconChevronRight size={16} />
                            </ActionIcon>
                        </div>
                    </div>

                    {/* Weekday headers */}
                    <div className="nepalidpck-daterangepicker-weekdays">
                        {NEPALI_WEEKDAYS.map((day, index) => (
                            <div
                                key={index}
                                className="nepalidpck-daterangepicker-weekday"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="nepalidpck-daterangepicker-days">
                        {/* Empty cells for days before month starts */}
                        {Array.from({ length: firstDay }, (_, i) => (
                            <div key={`empty-${i}`} className="nepalidpck-daterangepicker-empty" />
                        ))}
                        
                        {/* Days of the month */}
                        {days.map((day) => {
                            const dateStr = `${currentYear}-${currentMonth}-${day}`;
                            const isSelected = isDateSelected(day);
                            const inRange = isDateInRange(day);
                            const isDisabled = isDateDisabled(day);
                            const isStart = dateStr === selectedStart;
                            const isEnd = dateStr === selectedEnd;

                            return (
                                <button
                                    key={day}
                                    type="button"
                                    disabled={isDisabled}
                                    onClick={() => !isDisabled && handleDateClick(day)}
                                    onMouseEnter={() => !isDisabled && setHoverDate(dateStr)}
                                    onMouseLeave={() => setHoverDate(null)}
                                    className={`
                                        nepalidpck-daterangepicker-day
                                        ${isDisabled ? 'nepalidpck-daterangepicker-day-disabled' : ''}
                                        ${isSelected ? 'nepalidpck-daterangepicker-day-selected' : ''}
                                        ${inRange ? 'nepalidpck-daterangepicker-day-in-range' : ''}
                                        ${isStart ? 'nepalidpck-daterangepicker-day-start' : ''}
                                        ${isEnd ? 'nepalidpck-daterangepicker-day-end' : ''}
                                    `}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>

                    {/* Footer with today button */}
                    <div className="nepalidpck-daterangepicker-footer">
                        <Button
                            size="xs"
                            variant="subtle"
                            onClick={() => {
                                const today = todayDate();
                                setCurrentYear(today.currentYear);
                                setCurrentMonth(today.currentMonth);
                            }}
                        >
                            आज
                        </Button>
                        {(selectedStart || selectedEnd) && (
                            <Button
                                size="xs"
                                variant="subtle"
                                color="red"
                                onClick={handleClear}
                            >
                                सफा गर्नुहोस्
                            </Button>
                        )}
                    </div>
                </div>
            </Popover.Dropdown>
        </Popover>
    );
}

