import{_ as i,C as s,o as t,c as n,ai as r,E as d}from"./chunks/framework.B7D4qAzs.js";const E=JSON.parse('{"title":"UUID uuid","description":"","frontmatter":{},"headers":[],"relativePath":"api/uuid.md","filePath":"api/uuid.md"}'),l={name:"api/uuid.md"};function h(p,a,o,u,k,g){const e=s("Playground");return t(),n("div",null,[a[0]||(a[0]=r("",9)),d(e,{title:"UUID 生成",code:`return {
  uuid: generateUUID(),
  template: generateUUID('xx-yy-xx'),
  random8: generateString(),
  random16: generateString(16),
};`})])}const y=i(l,[["render",h]]);export{E as __pageData,y as default};
