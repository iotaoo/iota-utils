import{_ as a,C as t,o as e,c as n,ai as h,E as l}from"./chunks/framework.B7D4qAzs.js";const u=JSON.parse('{"title":"对象 object","description":"","frontmatter":{},"headers":[],"relativePath":"api/object.md","filePath":"api/object.md"}'),p={name:"api/object.md"};function k(r,s,d,o,E,g){const i=t("Playground");return e(),n("div",null,[s[0]||(s[0]=h("",13)),l(i,{title:"对象工具",code:`const source = { user: { name: 'Ann', age: 30 }, active: true };
return {
  flat: flattenObject(source),
  picked: pick(source.user, ['name']),
  omitted: omit(source.user, ['age']),
  merged: merge({ a: { x: 1 } }, { a: { y: 2 } }),
  name: getNestedValue(source, 'user.name'),
};`})])}const y=a(p,[["render",k]]);export{u as __pageData,y as default};
