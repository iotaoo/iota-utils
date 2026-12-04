import{_ as a,C as n,o as t,c as e,ai as h,E as l}from"./chunks/framework.B7D4qAzs.js";const c=JSON.parse('{"title":"日期 date","description":"","frontmatter":{},"headers":[],"relativePath":"api/date.md","filePath":"api/date.md"}'),k={name:"api/date.md"};function p(r,s,d,E,g,y){const i=n("Playground");return t(),e("div",null,[s[0]||(s[0]=h("",7)),l(i,{title:"日历生成",code:`const calendar = generateCalendar(2024, 2);
return {
  total: calendar.length,
  currentDays: calendar.filter(d => d.meta.type === 'current').length,
  first: calendar[0].meta,
};`})])}const F=a(k,[["render",p]]);export{c as __pageData,F as default};
