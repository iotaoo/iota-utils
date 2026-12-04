import{_ as a,C as t,o as h,c as n,ai as e,E as k}from"./chunks/framework.B7D4qAzs.js";const u=JSON.parse('{"title":"数组 array","description":"","frontmatter":{},"headers":[],"relativePath":"api/array.md","filePath":"api/array.md"}'),l={name:"api/array.md"};function p(d,s,r,E,o,y){const i=t("Playground");return h(),n("div",null,[s[0]||(s[0]=e("",20)),k(i,{title:"数组工具",code:`const users = [
  { id: 1, name: 'Ann', dept: 'IT' },
  { id: 2, name: 'Bob', dept: 'HR' },
  { id: 3, name: 'Cid', dept: 'IT' },
];
return {
  unique: uniqueBy(users, 'dept'),
  grouped: groupBy(users, 'dept'),
  sorted: sortBy(users, 'desc', 'id'),
  diff: diffArray(users, [{ id: 1 }]),
};`})])}const c=a(l,[["render",p]]);export{u as __pageData,c as default};
