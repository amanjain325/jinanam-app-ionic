import { DateTimeMode } from "@/types";

export const DateUtil = {
    getMinDate: (min: 'today' | string | null | undefined) => {
        if (!min) return null;
        if (min === 'today') {
            return new Date().toISOString();
        }
        return null;
    },

    formatDate: (dateStr: string) => {
        return new Date(dateStr).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    },

    formatTime: (dateString: string, format: '12-hour' | '24-hour' = '12-hour'): string => {
        const date = new Date(dateString);
        if (format === '12-hour') {
            return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        }
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    },

    formatFullDate: (dateString: string): string => {
        const date = new Date(dateString);

        // Check if it's today or tomorrow first
        if (DateUtil.isToday(dateString)) {
            return 'Today';
        } else if (DateUtil.isTomorrow(dateString)) {
            return 'Tomorrow';
        }

        // For other dates, use the original format
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'short' });
        const weekday = date.toLocaleString('en-US', { weekday: 'short' });
        return `${weekday}, ${day} ${month}`;
    },

    // Format date and time in ISO format with milliseconds (e.g., 2025-06-19T12:18:41.342)
    formatISODateTime: (date: Date | string): string => {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        return dateObj.toISOString();
    },

    // Format date and time in ISO format without milliseconds (e.g., 2025-06-19T12:18:41)
    formatISODateTimeNoMs: (date: Date | string): string => {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        return dateObj.toISOString().split('.')[0];
    },

    calculateDuration: (departureTime: string, arrivalTime: string): string => {
        const start = new Date(departureTime);
        const end = new Date(arrivalTime);
        const durationInMinutes = Math.floor((end.getTime() - start.getTime()) / (1000 * 60));
        const hours = Math.floor(durationInMinutes / 60);
        const minutes = durationInMinutes % 60;
        return `${hours}h ${minutes > 0 ? minutes + 'm' : ''}`;
    },

    // Format date as local time string (without timezone conversion)
    formatAsLocalTime: (date: Date | string): string => {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        // Return local time in HH:MM format
        return dateObj.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });
    },

    // Create local time string from date and time components
    createLocalTimeString: (dateString: string, timeString: string): string => {
        const [hours, minutes] = timeString.split(':');
        const date = new Date(dateString);
        date.setHours(parseInt(hours), parseInt(minutes), 0, 0);
        // Return in ISO format but preserve local time
        return date.toISOString();
    },

    // Calculate arrival time by adding duration to departure time (in local time)
    calculateArrivalTime: (departureTime: string, durationInMinutes: number): string => {
        const departureDate = new Date(departureTime);
        const durationInMs = Math.abs(durationInMinutes) * 60 * 1000; // Convert minutes to milliseconds
        const arrivalDate = new Date(departureDate.getTime() + durationInMs);
        return DateUtil.createLocalISOString(arrivalDate);
    },

    // Get current time in local format
    getCurrentLocalTime: (): string => {
        const now = new Date();
        return DateUtil.formatAsLocalTime(now);
    },

    // Get current date in YYYY-MM-DD format
    getCurrentDate: (): string => {
        return new Date().toISOString().split('T')[0];
    },

    // Get today's date in ISO format
    getTodayISO: (): string => {
        const today = new Date();
        return DateUtil.createLocalISOString(today);
    },

    // Get tomorrow's date in ISO format
    getTomorrowISO: (): string => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return DateUtil.createLocalISOString(tomorrow);
    },

    // Get today's date formatted for display
    getTodayFormatted: (): string => {
        const today = new Date();
        return today.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    },

    // Get tomorrow's date formatted for display
    getTomorrowFormatted: (): string => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    },

    // Check if a date is today
    isToday: (dateString: string): boolean => {
        const date = new Date(dateString);
        const today = new Date();
        return date.toDateString() === today.toDateString();
    },

    // Check if a date is tomorrow
    isTomorrow: (dateString: string): boolean => {
        const date = new Date(dateString);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return date.toDateString() === tomorrow.toDateString();
    },

    // Get relative date string (Today, Tomorrow, or formatted date)
    getRelativeDate: (dateString: string): string => {
        if (DateUtil.isToday(dateString)) {
            return 'Today';
        } else if (DateUtil.isTomorrow(dateString)) {
            return 'Tomorrow';
        } else {
            return DateUtil.formatDisplayValue(dateString, 'date');
        }
    },

    // Create ISO string that preserves local time (without timezone conversion)
    createLocalISOString: (date: Date): string => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        const milliseconds = String(date.getMilliseconds()).padStart(3, '0');

        return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}`;
    },

    // Format display value for DateTimePicker based on mode
    formatDisplayValue: (value: string, mode: DateTimeMode = 'datetime'): string => {
        if (!value) return '';

        const date = new Date(value);

        if (mode === 'date') {
            // Return formatted date
            return DateUtil.formatFullDate(value);
        }

        if (mode === 'time') {
            // Return formatted time in local timezone
            return date.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });
        }

        // datetime mode
        const formattedDate = DateUtil.formatFullDate(value);
        const formattedTime = date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        return `${formattedDate} at ${formattedTime}`;
    }
}