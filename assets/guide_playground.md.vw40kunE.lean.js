import{_ as a,C as r,o as c,c as n,ai as d,E as o}from"./chunks/framework.B7D4qAzs.js";const P=JSON.parse('{"title":"运行时演示说明","description":"","frontmatter":{},"headers":[],"relativePath":"guide/playground.md","filePath":"guide/playground.md"}'),l={name:"guide/playground.md"};function s(i,e,u,p,h,_){const t=r("Playground",!0);return c(),n("div",null,[e[0]||(e[0]=d("",8)),o(t,{title:"数组分块",code:"return arrChunk([1, 2, 3, 4, 5], 2);"}),o(t,{title:"分组与排序",code:`const users = [{ name: 'Ann', age: 30 }, { name: 'Bob', age: 20 }];
return { grouped: groupBy(users, 'name'), sorted: sortBy(users, 'asc', 'age') };`}),o(t,{title:"异步错误处理",code:`const [err, data] = await catchError(async () => {
  return Promise.resolve('ok');
});
return { err, data };`}),e[1]||(e[1]=d("",8))])}const m=a(l,[["render",s]]);export{P as __pageData,m as default};
