import { useState, useEffect } from 'react';
import { formattedDate, splitDate } from '../utils/date';
import todayDate from '../helper/today';
import bsToAd from '../functions/BsToAd';
import { BS } from '../helper/config';
import { Popover, TextInput, ActionIcon, Button  } from './mantine';
import { IconX, IconCalendar, IconChevronLeft, IconChevronRight } from './mantine';
import TimeInput from './mantine/TimeInput';

interface NepaliDatePickerProps {
    value?: string | null; // Date in format "YYYY-MM-DD" (BS)
    onChange?: (value: string | null) => void;
    placeholder?: string;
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

export default function NepaliDatePicker({
    value = null,
    onChange,
    placeholder = 'Pick date',
    label,
    size = 'md',
    className = '',
    clearable = true,
    minDate,
    maxDate,
}: NepaliDatePickerProps) {
    const [opened, setOpened] = useState(false);
    const inputId = `nepalidpck-datepicker-input-${Math.random().toString(36).substring(2, 15)}`;
    const [currentYear, setCurrentYear] = useState(() => {
        if (value) {
            const [year] = splitDate(value);
            return year;
        }
        const today = todayDate();
        return today.currentYear;
    });
    const [currentMonth, setCurrentMonth] = useState(() => {
        if (value) {
            const [, month] = splitDate(value);
            return month;
        }
        const today = todayDate();
        return today.currentMonth;
    });
    const [selectedDate, setSelectedDate] = useState<string | null>(value);

    useEffect(() => {
        setSelectedDate(value);
        if (value) {
            const [year, month] = splitDate(value);
            setCurrentYear(year);
            setCurrentMonth(month);
        }
    }, [value]);

    const formatDisplayDate = (date: string | null): string => {
        if (!date) return '';
        const [year, month, day] = splitDate(date);
        return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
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
            return adDate.getDay();
        } catch (error) {
            // Fallback calculation
            return (year * 365 + month * 30) % 7;
        }
    };

    const handleDateClick = (day: number) => {
        const dateStr = `${currentYear}-${currentMonth}-${day}`;
        setSelectedDate(dateStr);
        // Close popover after selecting date
        if (onChange) {
            onChange(dateStr);
        }
        setTimeout(() => {
            setOpened(false);
        }, 100);
    };

    const handleClear = () => {
        setSelectedDate(null);
        if (onChange) {
            onChange(null);
        }
    };




    const isDateSelected = (day: number): boolean => {
        const dateStr = `${currentYear}-${currentMonth}-${day}`;
        return dateStr === selectedDate;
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

    const handleTodayClick = () => {
        const today = todayDate();
        setCurrentYear(today.currentYear);
        setCurrentMonth(today.currentMonth);
        setSelectedDate(formattedDate(today.currentYear, today.currentMonth, today.currentDay));
        if (onChange) {
            onChange(formattedDate(today.currentYear, today.currentMonth, today.currentDay));
        }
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
                <div className={`nepalidpck-datepicker-wrapper ${className}`}>
                    {label && (
                        <label className="nepalidpck-textinput-label">
                            {label}
                        </label>
                    )}
                    <TextInput
                        readOnly
                        value={selectedDate ? formatDisplayDate(selectedDate) : ''}
                        placeholder={placeholder}
                        size={size}
                        id={inputId}
                        rightSection={
                            <div className="nepalidpck-datepicker-icons">
                                {clearable && selectedDate && (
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

            <Popover.Dropdown className="p-0">
                <div className="nepalidpck-datepicker-calendar">
                    {/* Header */}
                    <div className="nepalidpck-datepicker-header">
                        <div className="nepalidpck-datepicker-nav-left">
                            <ActionIcon
                                size="sm"
                                variant="subtle"
                                onClick={handlePreviousYear}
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
                        
                        <div className="nepalidpck-datepicker-month-year">
                            <div className="nepalidpck-datepicker-month-year-text">
                                {NEPALI_MONTHS[currentMonth - 1]} {currentYear}
                            </div>
                        </div>
                        
                        <div className="nepalidpck-datepicker-nav-right">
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
                            >
                                <IconChevronRight size={16} />
                            </ActionIcon>
                        </div>
                    </div>

                    {/* Weekday headers */}
                    <div className="nepalidpck-datepicker-weekdays">
                        {NEPALI_WEEKDAYS.map((day, index) => (
                            <div
                                key={index}
                                className="nepalidpck-datepicker-weekday"
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar grid */}
                    <div className="nepalidpck-datepicker-days">
                        {/* Empty cells for days before month starts */}
                        {Array.from({ length: firstDay }, (_, i) => (
                            <div key={`empty-${i}`} className="nepalidpck-datepicker-empty" />
                        ))}
                        
                        {/* Days of the month */}
                        {days.map((day) => {
                            const isSelected = isDateSelected(day);
                            const isDisabled = isDateDisabled(day);

                            return (
                                <button
                                    key={day}
                                    type="button"
                                    disabled={isDisabled}
                                    onClick={() => !isDisabled && handleDateClick(day)}
                                    className={`
                                        nepalidpck-datepicker-day
                                        ${isDisabled 
                                            ? 'nepalidpck-datepicker-day-disabled' 
                                            : 'nepalidpck-datepicker-day-enabled'
                                        }
                                        ${isSelected 
                                            ? 'nepalidpck-datepicker-day-selected' 
                                            : 'nepalidpck-datepicker-day-enabled'
                                        }
                                    `}
                                >
                                    {day}
                                </button>
                            );
                        })}
                    </div>

                    {/* Footer with today button */}
                    <div className="nepalidpck-datepicker-footer">
                        <Button
                            size="xs"
                            variant="subtle"
                            onClick={handleTodayClick}
                        >
                            आज
                        </Button>
                        {selectedDate && (
                            <Button
                                size="xs"
                                variant="subtle"
                                className="nepalidpck-button-variant-filled nepalidpck-button-color-red nepalidpck-button-size-xs"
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

