import{_ as e,C as t,o as a,c as l,ai as h,E as n}from"./chunks/framework.B7D4qAzs.js";const y=JSON.parse('{"title":"树结构 tree","description":"","frontmatter":{},"headers":[],"relativePath":"api/tree.md","filePath":"api/tree.md"}'),r={name:"api/tree.md"};function d(p,s,k,o,E,c){const i=t("Playground");return a(),l("div",null,[s[0]||(s[0]=h("",14)),n(i,{title:"树工具",code:`const tree = [
  { id: '1', title: 'Root', children: [
    { id: '1-1', title: 'Child One' },
    { id: '1-2', title: 'Child Two' },
  ]},
];
return {
  flat: toFlatTree(tree),
  found: findTreeNode(tree, '1-2'),
  fuzzy: fuzzySearchTree(tree, 'One'),
  searched: searchTree(tree, 'Child', { nameKey: 'title', buildFullPath: true }),
  removed: deleteTreeNode(tree, '1-1'),
};`})])}const g=e(r,[["render",d]]);export{y as __pageData,g as default};
