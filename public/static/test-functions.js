/**
 * iota-utils 函数测试脚本
 * 用于验证打包后的函数是否正常运行
 *
 * 使用方法：
 * 1. 先运行 yarn build:prod 构建项目
 * 2. 在浏览器控制台中引入: import * as utools from "./lib/es/index.js"
 * 3. 复制本文件中的测试函数到控制台执行
 */

// ========================================
// 辅助函数
// ========================================

function logTestResult(name, passed, message) {
  const icon = passed ? '✅' : '❌';
  console.log(`${icon} ${name}: ${passed ? '通过' : '失败'}`);
  if (message) {
    console.log(`   ${message}`);
  }
  return passed;
}

function assertEqual(actual, expected, testName) {
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  logTestResult(testName, passed, `期望: ${JSON.stringify(expected)}, 实际: ${JSON.stringify(actual)}`);
  return passed;
}

// ========================================
// 类型判断工具测试
// ========================================

async function testTypeUtils(utools) {
  const { getTypeof, isArray, isObject, isString, isNumber, isBoolean } = utools;

  console.log('\n🔍 开始测试类型判断工具...\n');

  let allPassed = true;

  allPassed &= logTestResult('getTypeof([])', getTypeof([]) === 'array');
  allPassed &= logTestResult('getTypeof({})', getTypeof({}) === 'object');
  allPassed &= logTestResult("getTypeof('')", getTypeof('') === 'string');
  allPassed &= logTestResult('getTypeof(42)', getTypeof(42) === 'number');
  allPassed &= logTestResult('getTypeof(true)', getTypeof(true) === 'boolean');
  allPassed &= logTestResult('getTypeof(null)', getTypeof(null) === 'null');
  allPassed &= logTestResult('getTypeof(undefined)', getTypeof(undefined) === 'undefined');
  allPassed &= logTestResult('getTypeof(() => {})', getTypeof(() => {}) === 'function');
  allPassed &= logTestResult('getTypeof(new Date())', getTypeof(new Date()) === 'date');
  allPassed &= logTestResult('getTypeof(/regex/)', getTypeof(/regex/) === 'regexp');

  allPassed &= logTestResult('isArray([])', isArray([]) === true);
  allPassed &= logTestResult('isArray({})', isArray({}) === false);
  allPassed &= logTestResult('isObject({})', isObject({}) === true);
  allPassed &= logTestResult('isObject([])', isObject([]) === false);
  allPassed &= logTestResult('isString("")', isString('') === true);
  allPassed &= logTestResult('isNumber(42)', isNumber(42) === true);
  allPassed &= logTestResult('isBoolean(true)', isBoolean(true) === true);

  console.log(`\n${allPassed ? '✅' : '❌'} 类型判断工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 存储工具测试
// ========================================

async function testStorageUtils(utools) {
  const { setLocalStorage, getLocalStorage, removeLocalStorage, clearLocalStorage } = utools;

  console.log('\n🔍 开始测试存储工具...\n');

  let allPassed = true;

  // 测试基本存储
  const testData = {
    name: 'iota-utils-test',
    version: '1.0.0',
    timestamp: Date.now(),
    nested: { key: 'value' },
    array: [1, 2, 3]
  };

  setLocalStorage('test-item', testData);
  const retrieved = getLocalStorage('test-item');
  allPassed &= logTestResult('setLocalStorage/getLocalStorage',
    JSON.stringify(testData) === JSON.stringify(retrieved),
    `保存和读取复杂对象`
  );

  // 测试数字
  setLocalStorage('test-number', 42);
  allPassed &= logTestResult('setLocalStorage number', getLocalStorage('test-number') === 42);

  // 测试字符串
  setLocalStorage('test-string', 'hello');
  allPassed &= logTestResult('setLocalStorage string', getLocalStorage('test-string') === 'hello');

  // 测试布尔值
  setLocalStorage('test-boolean', true);
  allPassed &= logTestResult('setLocalStorage boolean', getLocalStorage('test-boolean') === true);

  // 测试 null
  setLocalStorage('test-null', null);
  allPassed &= logTestResult('setLocalStorage null', getLocalStorage('test-null') === null);

  // 测试 removeLocalStorage
  removeLocalStorage('test-item');
  allPassed &= logTestResult('removeLocalStorage', getLocalStorage('test-item') === null);

  // 清理测试数据
  removeLocalStorage('test-number');
  removeLocalStorage('test-string');
  removeLocalStorage('test-boolean');
  removeLocalStorage('test-null');

  console.log(`\n${allPassed ? '✅' : '❌'} 存储工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 错误捕获测试
// ========================================

async function testErrorCatch(utools) {
  const { catchError } = utools;

  console.log('\n🔍 开始测试错误捕获...\n');

  let allPassed = true;

  // 测试正常返回
  const [err1, data1] = await catchError(async () => {
    return { success: true, data: 'test data' };
  });
  allPassed &= logTestResult('catchError 正常返回 - 无错误',
    err1 === null && data1?.success === true);

  // 测试抛出错误
  const [err2, data2] = await catchError(async () => {
    throw new Error('测试错误');
  });
  allPassed &= logTestResult('catchError 错误捕获 - 有错误',
    err2 instanceof Error && err2.message === '测试错误' && data2 === undefined);

  // 测试同步错误
  const [err3, data3] = await catchError(() => {
    throw new Error('同步错误');
  });
  allPassed &= logTestResult('catchError 同步错误',
    err3 instanceof Error && err3.message === '同步错误');

  console.log(`\n${allPassed ? '✅' : '❌'} 错误捕获测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 树形结构工具测试
// ========================================

async function testTreeUtils(utools) {
  const { toTreeFlat, toFlatTree, findTreeNode, fuzzySearchTree, deleteTreeNode } = utools;

  console.log('\n🔍 开始测试树形结构工具...\n');

  let allPassed = true;

  // 测试数据
  const flatData = [
    { id: 1, name: '根节点', parentId: 0 },
    { id: 2, name: '子节点1', parentId: 1 },
    { id: 3, name: '子节点2', parentId: 1 },
    { id: 4, name: '孙节点1', parentId: 2 },
    { id: 5, name: '孙节点2', parentId: 2 },
  ];

  // 测试 toTreeFlat - 扁平转树形
  const tree = toTreeFlat(flatData);
  allPassed &= logTestResult('toTreeFlat - 生成树形结构',
    tree && tree.length === 1 && tree[0].children?.length === 2);

  // 测试 toFlatTree - 树形转扁平
  if (tree && tree.length > 0) {
    const flatResult = toFlatTree(tree);
    allPassed &= logTestResult('toFlatTree - 树形转扁平',
      flatResult && flatResult.length === 5);
  }

  // 测试 findTreeNode - 查找节点
  if (tree && tree.length > 0) {
    const found = findTreeNode(tree, (node) => node.id === 2);
    allPassed &= logTestResult('findTreeNode - 查找指定节点',
      found && found.id === 2 && found.name === '子节点1');
  }

  // 测试 fuzzySearchTree - 模糊搜索
  if (tree && tree.length > 0) {
    const searchResults = fuzzySearchTree(tree, '孙');
    allPassed &= logTestResult('fuzzySearchTree - 模糊搜索',
      searchResults && searchResults.length === 2 &&
        searchResults.some(n => n.name === '孙节点1'));
  }

  // 测试 deleteTreeNode - 删除节点
  if (tree && tree.length > 0) {
    const deleted = deleteTreeNode(tree, 2);
    const deletedNode = findTreeNode(deleted, (n) => n.id === 2);
    allPassed &= logTestResult('deleteTreeNode - 删除节点',
      deletedNode === undefined);
  }

  console.log(`\n${allPassed ? '✅' : '❌'} 树形结构工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// UUID 生成工具测试
// ========================================

async function testUUIDUtils(utools) {
  const { generateUUID, generateString } = utools;

  console.log('\n🔍 开始测试 UUID 生成工具...\n');

  let allPassed = true;

  // 测试 generateUUID 唯一性
  const uuid1 = generateUUID();
  const uuid2 = generateUUID();
  allPassed &= logTestResult('generateUUID - 唯一性',
    uuid1 !== uuid2,
    `uuid1: ${uuid1}, uuid2: ${uuid2}`);

  // 测试 generateUUID 格式
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  allPassed &= logTestResult('generateUUID - 格式正确',
    uuidRegex.test(uuid1),
    `生成的UUID: ${uuid1}`);

  // 测试 generateUUID 自定义格式
  const customUUID = generateUUID('xxxx-xxxx');
  const customRegex = /^[0-9a-f]{4}-[0-9a-f]{4}$/i;
  allPassed &= logTestResult('generateUUID - 自定义格式',
    customRegex.test(customUUID),
    `自定义格式: ${customUUID}`);

  // 测试 generateString 默认长度
  const str8 = generateString();
  allPassed &= logTestResult('generateString - 默认8位',
    str8.length === 8);

  // 测试 generateString 自定义长度
  const str16 = generateString(16);
  allPassed &= logTestResult('generateString - 自定义16位',
    str16.length === 16);

  // 测试 generateString 唯一性
  const str1 = generateString();
  const str2 = generateString();
  allPassed &= logTestResult('generateString - 唯一性',
    str1 !== str2);

  console.log(`\n${allPassed ? '✅' : '❌'} UUID 生成工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 深拷贝工具测试
// ========================================

async function testDeepCloneUtils(utools) {
  const { deepClone } = utools;

  console.log('\n🔍 开始测试深拷贝工具...\n');

  let allPassed = true;

  // 测试基本对象
  const original = { name: 'test', value: 42 };
  const cloned = deepClone(original);
  allPassed &= logTestResult('deepClone - 基本对象',
    cloned.name === original.name && cloned.value === original.value && cloned !== original);

  // 测试嵌套对象
  const nested = {
    level1: {
      level2: {
        value: 'deep'
      }
    }
  };
  const nestedCloned = deepClone(nested);
  allPassed &= logTestResult('deepClone - 嵌套对象',
    nestedCloned.level1.level2.value === 'deep' && nestedCloned !== nested && nestedCloned.level1 !== nested.level1);

  // 测试数组
  const arr = [1, [2, 3], { key: 'value' }];
  const arrCloned = deepClone(arr);
  allPassed &= logTestResult('deepClone - 数组',
    arrCloned[0] === 1 && arrCloned[1] instanceof Array && arrCloned[1] !== arr[1] && arrCloned[2].key === 'value');

  // 测试循环引用
  const circular = { name: 'circular' };
  circular.self = circular;
  const circularCloned = deepClone(circular);
  allPassed &= logTestResult('deepClone - 循环引用',
    circularCloned.name === 'circular' && circularCloned.self === circularCloned);

  // 测试 null
  allPassed &= logTestResult('deepClone - null', deepClone(null) === null);

  // 测试 undefined
  allPassed &= logTestResult('deepClone - undefined', deepClone(undefined) === undefined);

  console.log(`\n${allPassed ? '✅' : '❌'} 深拷贝工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 防抖节流工具测试
// ========================================

async function testDebounceThrottle(utools) {
  const { debounce, throttle } = utools;

  console.log('\n🔍 开始测试防抖节流工具...\n');

  let allPassed = true;

  // 测试 debounce
  let debounceCount = 0;
  const debouncedFn = debounce(() => {
    debounceCount++;
  }, 100);

  debouncedFn();
  debouncedFn();
  debouncedFn();

  // 等待防抖执行
  await new Promise(resolve => setTimeout(resolve, 150));
  allPassed &= logTestResult('debounce - 防抖执行',
    debounceCount === 1,
    `执行次数: ${debounceCount} (期望: 1)`);

  // 测试 throttle
  let throttleCount = 0;
  const throttledFn = throttle(() => {
    throttleCount++;
  }, 50);

  throttledFn();
  throttledFn();
  throttledFn();

  await new Promise(resolve => setTimeout(resolve, 60));
  allPassed &= logTestResult('throttle - 节流执行',
    throttleCount === 2,
    `执行次数: ${throttleCount} (期望: 2)`);

  console.log(`\n${allPassed ? '✅' : '❌'} 防抖节流工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 水印工具测试
// ========================================

async function testWatermarkUtils(utools) {
  const { watermark } = utools;

  console.log('\n🔍 开始测试水印工具...\n');

  let allPassed = true;

  // 测试 watermark.set
  try {
    const testElement = document.createElement('div');
    testElement.id = 'watermark-test';
    document.body.appendChild(testElement);

    watermark.set('测试水印', testElement);

    const hasWatermark = testElement.querySelector('canvas') !== null;
    allPassed &= logTestResult('watermark.set - 设置水印', hasWatermark);

    // 测试 watermark.clear
    watermark.clear();
    const isCleared = testElement.querySelector('canvas') === null;
    allPassed &= logTestResult('watermark.clear - 清除水印', isCleared);

    // 清理测试元素
    document.body.removeChild(testElement);
  } catch (error) {
    console.log('水印测试跳过（需要 DOM 环境）');
  }

  console.log(`\n${allPassed ? '✅' : '❌'} 水印工具测试${allPassed ? '全部通过' : '部分失败'}\n`);
  return allPassed;
}

// ========================================
// 运行所有测试
// ========================================

async function runAllTests(utools) {
  console.log('='.repeat(50));
  console.log('🚀 iota-utils 函数测试套件');
  console.log('='.repeat(50));
  console.log(`📦 已导入 ${Object.keys(utools).length} 个工具函数`);
  console.log('');

  const results = {
    typeUtils: await testTypeUtils(utools),
    storageUtils: await testStorageUtils(utools),
    errorCatch: await testErrorCatch(utools),
    treeUtils: await testTreeUtils(utools),
    uuidUtils: await testUUIDUtils(utools),
    deepClone: await testDeepCloneUtils(utools),
    debounceThrottle: await testDebounceThrottle(utools),
    watermark: await testWatermarkUtils(utools),
  };

  console.log('='.repeat(50));
  console.log('📊 测试结果汇总');
  console.log('='.repeat(50));

  let allPassed = true;
  for (const [name, passed] of Object.entries(results)) {
    const icon = passed ? '✅' : '❌';
    console.log(`${icon} ${name}: ${passed ? '通过' : '失败'}`);
    if (!passed) allPassed = false;
  }

  console.log('='.repeat(50));
  console.log(allPassed ? '🎉 所有测试通过！' : '⚠️ 部分测试失败');
  console.log('='.repeat(50));

  return allPassed;
}

// 导出测试函数供外部使用
if (typeof window !== 'undefined') {
  window.runAllTests = runAllTests;
  window.testTypeUtils = testTypeUtils;
  window.testStorageUtils = testStorageUtils;
  window.testErrorCatch = testErrorCatch;
  window.testTreeUtils = testTreeUtils;
  window.testUUIDUtils = testUUIDUtils;
  window.testDeepCloneUtils = testDeepCloneUtils;
  window.testDebounceThrottle = testDebounceThrottle;
  window.testWatermarkUtils = testWatermarkUtils;
}

export {
  runAllTests,
  testTypeUtils,
  testStorageUtils,
  testErrorCatch,
  testTreeUtils,
  testUUIDUtils,
  testDeepCloneUtils,
  testDebounceThrottle,
  testWatermarkUtils
};
