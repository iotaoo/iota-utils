type CalendarDay = {
    date: Date;
    meta: {
        year: number;
        month: number;
        day: number;
        dayOfWeek: string;
        type: "prev" | "current" | "next";
        formattedDate: string;
    };
};
export declare function generateCalendar(year: number, month: number): CalendarDay[];
export {};
