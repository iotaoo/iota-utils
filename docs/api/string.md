# 字符串 string

模板替换与 URL 参数处理。

## formatStr

替换第一个 `%u` 占位符。

```ts
formatStr("Hello %u", "World"); // "Hello World"
```

## templateReplace

把 `((key))` 形式的占位符替换为对象中的值。可传第三个参数自定义正则。

```ts
templateReplace("Hello ((name)), age is ((age))", { name: "Ann", age: 30 });
// "Hello Ann, age is 30"

templateReplace("Hello {{name}}", { name: "World" }, /\{\{(\w+)\}\}/g);
// "Hello World"
```

## decodeParams / encodeParams

```ts
decodeParams("name=John&age=30"); // { name: "John", age: "30" }
encodeParams({ name: "John", age: 30 }); // "?name=John&age=30"
```

数组会按 `URLSearchParams` 默认规则编码：`{ names: ["a", "b"] }` → `?names=a%2Cb`。

## 在线运行

<Playground title="字符串工具" :code="`return {
  template: templateReplace('Hi ((name)), you are ((age))', { name: 'Ann', age: 28 }),
  decoded: decodeParams('name=John&age=30'),
  encoded: encodeParams({ name: 'John', age: 30, tags: ['a', 'b'] }),
};`" />
