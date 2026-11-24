# 日期 date

## generateCalendar

生成指定年月的日历数据，包含用于补齐完整周的前后月份日期。

```ts
const calendar = generateCalendar(2024, 2);

calendar.forEach((day) => {
  if (day.meta.type === "current") {
    console.log(day.meta.formattedDate, day.meta.dayOfWeek);
  }
});
```

`month` 范围 1-12。每个元素结构：

```ts
interface CalendarDay {
  date: Date;
  meta: {
    year: number;
    month: number;
    day: number;
    dayOfWeek: string;
    type: "prev" | "current" | "next";
    formattedDate: string; // yyyy-mm-dd
  };
}
```

## 在线运行

<Playground title="日历生成" :code="`const calendar = generateCalendar(2024, 2);
return {
  total: calendar.length,
  currentDays: calendar.filter(d => d.meta.type === 'current').length,
  first: calendar[0].meta,
};`" />
