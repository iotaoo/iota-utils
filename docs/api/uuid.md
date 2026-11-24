# UUID uuid

## generateUUID

生成 UUID v4。支持 `x`/`y` 模板占位符，使用 Web Crypto。

```ts
generateUUID();          // "550e8400-e29b-41d4-a716-446655440000"
generateUUID("xxxx-xxxx"); // "a1b2-c3d4"
```

## generateString

生成随机字符串，首字符始终为大写字母，其余为大写字母或数字。

```ts
generateString();    // 默认 8 位
generateString(16);  // 自定义长度
```

`length` 必须是正整数。随机源为 `crypto.getRandomValues`，不可预测。

## 在线运行

<Playground title="UUID 生成" :code="`return {
  uuid: generateUUID(),
  template: generateUUID('xx-yy-xx'),
  random8: generateString(),
  random16: generateString(16),
};`" />
