## iota-tools

### 类型判断：

```ts
// 数据类型
function etTypeof(value: any): string

// 是否是数组
function isArray(value: any): boolean

// 是否是布尔值
function isBoolean(value: any): boolean

// 是否是字符串类型
function isString(value: any): boolean

// 是否是数字
function isNumber(value: any): boolean

// 是否是object 类型 - @::
function isObject(value: any): boolean

// 是否是一个方法
function isFunction(value: any): boolean

// 是否是一个Map
function isMap(value: any): boolean

// 是否是一个Set 类型
function isSet(value: any): boolean

// 是否是一个Symbol 类型
function isSymbol(value: any): boolean
```

### 复制文本的方法

```ts
// 复制文本
function copyText(text: string): void
```

### 阻塞进程方法

```ts
// 进程阻塞
function sleep(ms: number): void
```

### LocalStorage 存取

```ts
// 向 localStorage 存数据
function setLocalStorage(key: string, data: any)

// 向 localStorage 取数据
function getLocalStorage(key: string): any

// 移除 localStorage 数据
function removeLocalStorageKey(...args: string[])
```

### SessionStorage 存取

```ts
// 向 sessionStorage 存数据
function setSessionStorage(key: string, data: any)

// 向 sessionStorage 取数据
function getSessionStorage(key: string): any

// 移除 sessionStorage 数据
function removeSessionStorageKey(...args: string[])
```

### 拉流、文件流下载

```ts
// 下载文件流
function downFile(stream: string | ArrayBuffer, name: string, mimeType: string = "text/plain;charset=utf-8")

// 拉流且下载文件流
function downStream(path: string, defaultName: string, token?: string, params?: Record<string, any>)
```

### 数组处理方法

```ts
// 根据key 类型数据去去重
function uniqueArrayByProperty<T>(array: T[], key: keyof T): T[]

// 对数组切片
function arraySlice<T>(array: T[], len: number): T[][]
```

### object 数据处理

```ts
// 对象扁平话  parentKey: string = "", res: any = {} 递归使用，只需传入对应对象即可
function flattenObject(obj: any, parentKey: string = "", res: any = {})

// 扁平反转
function unflattenObject(obj: any)
```

### 字符处理

```ts
// 字符串format 替换
function format(str:string,...args:string[]):string

// 模版字符串替换
function templateReplace(str:string, data:Record<string,any>,egex: RegExp = /\(\((\w+)\)\)/g):string

// 将字符串转成对象 {key:value}
function decodeParams(queryString: string)

// 将对象转成 ?key=value&key=value
function encodeParams(query: Record<string, any>)
```

### Tree 数据处理

```ts
// 树 -> 扁平树
function toFlatTree(origin: TreeData[])

// 扁平树 -> 树
function toTreeFlat<T extends TreeData>(origin: T[], parentId: number | string = "root")

// 深拷贝
function deepClone<T = any>(obj: T): T

// 删除某个节点 纯函数
function deleteTreeNode<T extends TreeData>(origin: T[], id: string | number, key: keyof T = "id"): T[]

// 查找某个节点 - 返回同指针数据
function findTreeNode<T extends TreeData>(origin: T[], findValue: any, key: keyof T = "id"): T | null

// 模糊查询 树节点
function fuzzySearchTree<T extends TreeData>(treeData: T[], findStr: string, label: keyof T = "title"): T[]
```

### 异步

```ts
// promsie 借鉴awit-to的设计 向作者致敬
function awitto<T>(promise: Promise<T>):  Promise<[any, T | null]>
```

### 切片上传

```ts
// 定义
function async function uploadSlice(
  file: File,
  sliceSize: number,
  uploadUrl: string,
  onProgress?: (progress: number) => void,
  config?: UploadConfig,
): Promise<{finish:boolean,failedSlices:any}>

// 使用方式
uploadSlice(file, sliceSize, uploadUrl, (progress) => {
  console.log(`总上传进度：${progress}%`);
}, config)
.then(({ successSlices, failedSlices }) => {
  console.log("上传完成！成功的切片：", failedSlices);
})
.catch(({ message, successSlices, failedSlices }) => {
  console.error(message);
  console.log("失败的切片：", failedSlices);
  // 可以在这里实现失败切片的重试逻辑 可继续回调 uploadSlice
});

```
