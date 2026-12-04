import{_ as a,C as t,o as e,c as h,ai as n,E as l}from"./chunks/framework.B7D4qAzs.js";const y=JSON.parse('{"title":"通用工具 utools","description":"","frontmatter":{},"headers":[],"relativePath":"api/utools.md","filePath":"api/utools.md"}'),p={name:"api/utools.md"};function k(d,s,r,o,c,E){const i=t("Playground");return e(),h("div",null,[s[0]||(s[0]=n("",16)),l(i,{title:"通用工具",code:`const [err, data] = await catchError(async () => {
  if (Math.random() < 0.5) throw new Error('模拟失败');
  return '成功';
});
return {
  type: getTypeof(new Map()),
  guards: [isArray([]), isDate(new Date()), isPromise(Promise.resolve())],
  error: err?.message ?? null,
  data,
};`})])}const F=a(p,[["render",k]]);export{y as __pageData,F as default};
