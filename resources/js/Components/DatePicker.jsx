import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import dayjs from 'dayjs';
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

const formatDate = (date, format = 'YYYY-MM-DD') => {
    if (!date) return '';
    return dayjs(date).format(format);
};

const parseDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
};

const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return dayjs(date1).isSame(date2, 'day');
};

const isDateInRange = (date, startDate, endDate) => {
    if (!date || !startDate || !endDate) return false;
    return dayjs(date).isBetween(startDate, endDate) || 
           dayjs(date).isSame(startDate, 'day') || 
           dayjs(date).isSame(endDate, 'day');
};

const getHumanReadableDate = (date) => {
    if (!date) return '';
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    
    if (dayjs(date).isSame(today, 'day')) {
        return 'Today';
    } else if (dayjs(date).isSame(yesterday, 'day')) {
        return 'Yesterday';
    }
    return null;
};

const getMonthDays = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        days.push({
            date: new Date(year, month - 1, prevMonth.getDate() - i),
            isCurrentMonth: false,
            isPrevMonth: true
        });
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
        days.push({
            date: new Date(year, month, day),
            isCurrentMonth: true,
            isPrevMonth: false
        });
    }
    
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
        days.push({
            date: new Date(year, month + 1, day),
            isCurrentMonth: false,
            isPrevMonth: false
        });
    }
    
    return days;
};

export const DatePicker = ({
    value,
    onChange,
    placeholder = 'Select date',
    format = 'YYYY-MM-DD',
    disabled = false,
    minDate = null,
    maxDate = null,
    className = '',
    size = 'default',
    showHumanReadable = true
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [inputValue, setInputValue] = useState('');
    const containerRef = useRef(null);

    useEffect(() => {
        if (value) {
            const date = parseDate(value);
            if (date) {
                setCurrentDate(date);
                setInputValue(formatDate(date, format));
            }
        } else {
            setInputValue('');
        }
    }, [value, format]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDateSelect = (date) => {
        const formattedDate = formatDate(date, format);
        setInputValue(formattedDate);
        onChange && onChange(date, formattedDate);
        setIsOpen(false);
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        const date = parseDate(value);
        if (date) {
            setCurrentDate(date);
            onChange && onChange(date, value);
        }
    };

    const navigateMonth = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + direction);
            return newDate;
        });
    };

    const isDateDisabled = (date) => {
        if (minDate && dayjs(date).isBefore(minDate)) return true;
        if (maxDate && dayjs(date).isAfter(maxDate)) return true;
        return false;
    };

    const days = getMonthDays(currentDate.getFullYear(), currentDate.getMonth());
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const selectedDate = value ? parseDate(value) : null;
    const humanReadableText = selectedDate && showHumanReadable ? getHumanReadableDate(selectedDate) : null;

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <div className="relative">
                <Input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    placeholder={placeholder}
                    disabled={disabled}
                    size={size}
                    className="pr-10 cursor-pointer"
                    onClick={() => !disabled && setIsOpen(true)}
                    readOnly
                />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0 hover:bg-transparent"
                >
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                </Button>
            </div>

            {humanReadableText && !isOpen && (
                <div className="flex items-center gap-2 mt-2">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <Badge variant="secondary" className="text-xs font-normal">
                        {humanReadableText}
                    </Badge>
                </div>
            )}

            {isOpen && (
                <Card className="absolute z-50 mt-2 w-80 p-0">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigateMonth(-1)}
                                className="h-7 w-7 p-0"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <div className="flex gap-2">
                                <select
                                    value={currentDate.getMonth()}
                                    onChange={(e) => setCurrentDate(prev => new Date(prev.getFullYear(), parseInt(e.target.value), 1))}
                                    className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer hover:bg-accent rounded px-2 py-1"
                                >
                                    {monthNames.map((month, index) => (
                                        <option key={month} value={index}>{month}</option>
                                    ))}
                                </select>
                                <select
                                    value={currentDate.getFullYear()}
                                    onChange={(e) => setCurrentDate(prev => new Date(parseInt(e.target.value), prev.getMonth(), 1))}
                                    className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer hover:bg-accent rounded px-2 py-1"
                                >
                                    {Array.from({ length: 21 }, (_, i) => {
                                        const year = new Date().getFullYear() - 10 + i;
                                        return <option key={year} value={year}>{year}</option>;
                                    })}
                                </select>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigateMonth(1)}
                                className="h-7 w-7 p-0"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {weekDays.map(day => (
                                <div key={day} className="text-xs font-medium text-muted-foreground text-center p-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-4">
                            {days.map(({ date, isCurrentMonth }, index) => {
                                const isSelected = value && isSameDay(date, parseDate(value));
                                const isToday = isSameDay(date, new Date());
                                const isDisabled = isDateDisabled(date);

                                return (
                                    <Button
                                        key={index}
                                        variant={isSelected ? "default" : "ghost"}
                                        size="sm"
                                        onClick={() => !isDisabled && handleDateSelect(date)}
                                        disabled={isDisabled}
                                        className={`
                                            h-8 w-8 p-0 relative
                                            ${isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}
                                            ${isToday && !isSelected ? 'bg-accent font-medium' : ''}
                                            ${isSelected ? 'bg-primary text-white hover:bg-primary/90' : ''}
                                        `}
                                    >
                                        {date.getDate()}
                                        {isToday && !isSelected && (
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                                        )}
                                    </Button>
                                );
                            })}
                        </div>

                        <Separator className="mb-3" />

                        <div className="flex justify-between items-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    const today = new Date();
                                    handleDateSelect(today);
                                }}
                                className="text-xs"
                            >
                                Today
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setInputValue('');
                                    onChange && onChange(null, '');
                                    setIsOpen(false);
                                }}
                                className="text-xs text-muted-foreground"
                            >
                                Clear
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export const DateRangePicker = ({
    startDate,
    endDate,
    onChange,
    placeholder = 'Select date range',
    format = 'YYYY-MM-DD',
    disabled = false,
    minDate = null,
    maxDate = null,
    className = '',
    size = 'default',
    showHumanReadable = true
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectingStart, setSelectingStart] = useState(true);
    const [hoverDate, setHoverDate] = useState(null);
    const [localStartDate, setLocalStartDate] = useState(null);
    const [localEndDate, setLocalEndDate] = useState(null);
    const containerRef = useRef(null);

    useEffect(() => {
        setLocalStartDate(startDate);
        setLocalEndDate(endDate);
        
        if (!startDate && !endDate) {
            setSelectingStart(true);
        } else if (startDate && !endDate) {
            setSelectingStart(false);
        } else if (startDate && endDate) {
            setSelectingStart(true);
        }
    }, [startDate, endDate]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleDateSelect = (date) => {
        if (selectingStart) {
            setLocalStartDate(date);
            setLocalEndDate(null);
            setSelectingStart(false);
        } else {
            let finalStartDate = localStartDate;
            let finalEndDate = date;
            
            if (dayjs(date).isBefore(localStartDate)) {
                finalStartDate = date;
                finalEndDate = localStartDate;
            }
            
            setLocalStartDate(finalStartDate);
            setLocalEndDate(finalEndDate);
            setSelectingStart(true);
            setIsOpen(false);
            
            onChange && onChange(finalStartDate, finalEndDate);
        }
    };

    const navigateMonth = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + direction);
            return newDate;
        });
    };

    const isDateDisabled = (date) => {
        if (minDate && dayjs(date).isBefore(minDate)) return true;
        if (maxDate && dayjs(date).isAfter(maxDate)) return true;
        return false;
    };

    const isDateInPreviewRange = (date) => {
        if (!localStartDate || !hoverDate || selectingStart) return false;
        const rangeStart = dayjs(localStartDate).isBefore(hoverDate) ? localStartDate : hoverDate;
        const rangeEnd = dayjs(localStartDate).isBefore(hoverDate) ? hoverDate : localStartDate;
        return dayjs(date).isBetween(rangeStart, rangeEnd) || 
               dayjs(date).isSame(rangeStart, 'day') || 
               dayjs(date).isSame(rangeEnd, 'day');
    };

    const displayValue = startDate && endDate
        ? `${formatDate(startDate, format)} - ${formatDate(endDate, format)}`
        : startDate
            ? `${formatDate(startDate, format)} - ...`
            : '';

    const days = getMonthDays(currentDate.getFullYear(), currentDate.getMonth());
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const getHumanReadableRange = () => {
        if (!startDate) return null;
        const humanReadableStart = getHumanReadableDate(startDate);
        if (humanReadableStart && !endDate) {
            return `${humanReadableStart} - ...`;
        }
        return null;
    };

    const humanReadableText = showHumanReadable ? getHumanReadableRange() : null;

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <div className="relative">
                <Input
                    type="text"
                    value={displayValue}
                    placeholder={placeholder}
                    disabled={disabled}
                    size={size}
                    className="pr-10 cursor-pointer"
                    onClick={() => !disabled && setIsOpen(true)}
                    readOnly
                />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0 hover:bg-transparent"
                >
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                </Button>
            </div>

            {humanReadableText && !isOpen && (
                <div className="flex items-center gap-2 mt-2">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <Badge variant="secondary" className="text-xs font-normal">
                        {humanReadableText}
                    </Badge>
                </div>
            )}

            {isOpen && (
                <Card className="absolute z-50 mt-2 w-80 p-0">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigateMonth(-1)}
                                className="h-7 w-7 p-0"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </Button>
                            <div className="flex gap-2">
                                <select
                                    value={currentDate.getMonth()}
                                    onChange={(e) => setCurrentDate(prev => new Date(prev.getFullYear(), parseInt(e.target.value), 1))}
                                    className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer hover:bg-accent rounded px-2 py-1"
                                >
                                    {monthNames.map((month, index) => (
                                        <option key={month} value={index}>{month}</option>
                                    ))}
                                </select>
                                <select
                                    value={currentDate.getFullYear()}
                                    onChange={(e) => setCurrentDate(prev => new Date(parseInt(e.target.value), prev.getMonth(), 1))}
                                    className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer hover:bg-accent rounded px-2 py-1"
                                >
                                    {Array.from({ length: 21 }, (_, i) => {
                                        const year = new Date().getFullYear() - 10 + i;
                                        return <option key={year} value={year}>{year}</option>;
                                    })}
                                </select>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => navigateMonth(1)}
                                className="h-7 w-7 p-0"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="flex items-center justify-center mb-3">
                            <Badge variant={selectingStart ? "default" : "secondary"} className="text-xs">
                                {selectingStart ? 'Select start date' : 'Select end date'}
                            </Badge>
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-2">
                            {weekDays.map(day => (
                                <div key={day} className="text-xs font-medium text-muted-foreground text-center p-2">
                                    {day}
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1 mb-4">
                            {days.map(({ date, isCurrentMonth }, index) => {
                                const isStartDate = startDate && isSameDay(date, startDate);
                                const isEndDate = endDate && isSameDay(date, endDate);
                                const isInRange = startDate && endDate && isDateInRange(date, startDate, endDate);
                                const isInPreviewRange = isDateInPreviewRange(date);
                                const isToday = isSameDay(date, new Date());
                                const isDisabled = isDateDisabled(date);

                                let buttonVariant = "ghost";
                                let buttonClassName = `h-8 w-8 p-0 relative ${isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}`;

                                if (isStartDate || isEndDate) {
                                    buttonVariant = "default";
                                    buttonClassName += " bg-primary text-white hover:bg-primary/90";
                                } else if (isInRange || isInPreviewRange) {
                                    buttonClassName += " bg-accent text-accent-foreground";
                                } else if (isToday) {
                                    buttonClassName += " bg-accent font-medium";
                                }

                                return (
                                    <Button
                                        key={index}
                                        variant={buttonVariant}
                                        size="sm"
                                        onClick={() => !isDisabled && handleDateSelect(date)}
                                        onMouseEnter={() => !selectingStart && setHoverDate(date)}
                                        onMouseLeave={() => setHoverDate(null)}
                                        disabled={isDisabled}
                                        className={buttonClassName}
                                    >
                                        {date.getDate()}
                                        {isToday && !isStartDate && !isEndDate && (
                                            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                                        )}
                                    </Button>
                                );
                            })}
                        </div>

                        <Separator className="mb-3" />

                        <div className="flex justify-between items-center">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                    const today = new Date();
                                    handleDateSelect(today);
                                }}
                                className="text-xs"
                            >
                                Today
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    onChange && onChange(null, null);
                                    setSelectingStart(true);
                                    setIsOpen(false);
                                }}
                                className="text-xs text-muted-foreground"
                            >
                                Clear
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

export default { DatePicker, DateRangePicker };