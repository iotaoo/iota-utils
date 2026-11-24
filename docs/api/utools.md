# 通用工具 utools

类型判断、异步错误处理、防抖节流、剪贴板与延时。

## 类型判断

`getTypeof(value)` 返回精确类型名：`'array'`、`'object'`、`'null'`、`'date'`、`'map'` 等。

同时导出的类型守卫：`isArray`、`isBoolean`、`isString`、`isNumber`、`isObject`、`isFunction`、`isMap`、`isSet`、`isSymbol`、`isDate`、`isRegExp`、`isPromise`、`isNull`、`isUndefined`、`isBigInt`、`isPrimitive`、`isPlainObject`，以及 `getTypeInfo` 和 `DataType` 枚举。

```ts
getTypeof([]); // 'array'
isArray([]); // true
isPlainObject({}); // true
```

## catchError / wrapCatch

Go 风格错误处理，返回 `[error, data]`。

```ts
const [err, data] = await catchError(async () => {
  return await fetch("/api/data").then((r) => r.json());
});

const safeFetch = wrapCatch(fetch);
const [err2, result] = await safeFetch("/api/data");
```

失败时 `error` 为 `Error`，`data` 为 `undefined`；成功时 `error` 为 `null`。

## debounce / throttle

保留调用时的 `this` 与参数。

```ts
const debounced = debounce((q: string) => console.log(q), 300);
const throttled = throttle(() => console.log("scroll"), 100);
```

## copyText / sleep

```ts
await copyText("Hello"); // 优先 Clipboard API，失败回退 execCommand
await sleep(1000);
sleep.sync(1000); // 同步阻塞式兼容 API，不推荐
```

## 在线运行

<Playground title="通用工具" :code="`const [err, data] = await catchError(async () => {
  if (Math.random() < 0.5) throw new Error('模拟失败');
  return '成功';
});
return {
  type: getTypeof(new Map()),
  guards: [isArray([]), isDate(new Date()), isPromise(Promise.resolve())],
  error: err?.message ?? null,
  data,
};`" />
