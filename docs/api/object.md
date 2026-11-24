# 对象 object

扁平化、选取/排除、深度合并与安全读取。

## flattenObject / restoreObject

```ts
flattenObject({ user: { name: "Ann", address: { city: "NY" } } });
// { 'user.name': 'Ann', 'user.address.city': 'NY' }

restoreObject({ "user.name": "Ann", "user.age": 30 });
// { user: { name: 'Ann', age: 30 } }
```

`unflattenObject` 是 `restoreObject` 的弃用别名。两者都会拒绝 `__proto__`、`prototype`、`constructor` 等危险键。

## pick / omit

```ts
pick({ name: "Ann", age: 30, gender: "f" }, ["name", "age"]);
// { name: "Ann", age: 30 }

omit({ name: "Ann", age: 30, gender: "f" }, ["gender"]);
// { name: "Ann", age: 30 }
```

## merge

递归合并多个对象，后面的覆盖前面的。返回无原型对象，拒绝危险键。

```ts
merge({ a: { x: 1, y: 10 } }, { a: { y: 2 } }, { b: 3 });
// { a: { x: 1, y: 2 }, b: 3 }
```

## getNestedValue / isEmpty

```ts
getNestedValue({ a: { b: { c: 1 } } }, "a.b.c"); // 1
getNestedValue({ a: 1 }, "a.b", "default"); // "default"

isEmpty({}); // true
isEmpty([]); // true
isEmpty(null); // true
```

## 在线运行

<Playground title="对象工具" :code="`const source = { user: { name: 'Ann', age: 30 }, active: true };
return {
  flat: flattenObject(source),
  picked: pick(source.user, ['name']),
  omitted: omit(source.user, ['age']),
  merged: merge({ a: { x: 1 } }, { a: { y: 2 } }),
  name: getNestedValue(source, 'user.name'),
};`" />
