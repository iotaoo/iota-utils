/**
 * Mock 数据生成器
 * 用于生成测试数据，包括组织机构树、用户数据等
 */

// ========================================
// 组织机构树数据
// ========================================

export const organizationTree = [
  { id: 1, name: "总公司", code: "HQ", parentId: 0, level: 1, description: "集团总部" },
  { id: 2, name: "技术中心", code: "TC", parentId: 1, level: 2, description: "技术研发中心" },
  { id: 3, name: "产品中心", code: "PC", parentId: 1, level: 2, description: "产品管理中心" },
  { id: 4, name: "运营中心", code: "OC", parentId: 1, level: 2, description: "运营管理中心" },
  { id: 5, name: "财务中心", code: "FC", parentId: 1, level: 2, description: "财务管理中心" },
  { id: 6, name: "人力资源部", code: "HR", parentId: 1, level: 2, description: "人力资源部" },
  { id: 7, name: "前端开发组", code: "FE", parentId: 2, level: 3, description: "前端开发团队" },
  { id: 8, name: "后端开发组", code: "BE", parentId: 2, level: 3, description: "后端开发团队" },
  { id: 9, name: "测试组", code: "QA", parentId: 2, level: 3, description: "质量保证团队" },
  { id: 10, name: "运维组", code: "OPS", parentId: 2, level: 3, description: "运维团队" },
  { id: 11, name: "产品一组", code: "P1", parentId: 3, level: 3, description: "产品一队" },
  { id: 12, name: "产品二组", code: "P2", parentId: 3, level: 3, description: "产品二队" },
  { id: 13, name: "设计组", code: "DESIGN", parentId: 3, level: 3, description: "UI/UX设计团队" },
  { id: 14, name: "市场运营组", code: "MKT", parentId: 4, level: 3, description: "市场运营团队" },
  { id: 15, name: "用户运营组", code: "USER", parentId: 4, level: 3, description: "用户运营团队" },
  { id: 16, name: "内容运营组", code: "CONTENT", parentId: 4, level: 3, description: "内容运营团队" },
  { id: 17, name: "财务一组", code: "F1", parentId: 5, level: 3, description: "财务一队" },
  { id: 18, name: "财务二组", code: "F2", parentId: 5, level: 3, description: "财务二队" },
  { id: 19, name: "招聘组", code: "RECRUIT", parentId: 6, level: 3, description: "招聘团队" },
  { id: 20, name: "培训组", code: "TRAIN", parentId: 6, level: 3, description: "培训团队" },
  { id: 21, name: "React小组", code: "REACT", parentId: 7, level: 4, description: "React开发小组" },
  { id: 22, name: "Vue小组", code: "VUE", parentId: 7, level: 4, description: "Vue开发小组" },
  { id: 23, name: "Node.js小组", code: "NODE", parentId: 8, level: 4, description: "Node.js开发小组" },
  { id: 24, name: "Java小组", code: "JAVA", parentId: 8, level: 4, description: "Java开发小组" },
  { id: 25, name: "Python小组", code: "PYTHON", parentId: 8, level: 4, description: "Python开发小组" },
];

// ========================================
// 用户数据
// ========================================

export const users = [
  { id: 1, name: "张三", age: 28, email: "zhangsan@example.com", department: "前端开发组", departmentId: 7, role: "工程师", salary: 15000 },
  { id: 2, name: "李四", age: 32, email: "lisi@example.com", department: "后端开发组", departmentId: 8, role: "高级工程师", salary: 20000 },
  { id: 3, name: "王五", age: 25, email: "wangwu@example.com", department: "测试组", departmentId: 9, role: "测试工程师", salary: 12000 },
  { id: 4, name: "赵六", age: 35, email: "zhaoliu@example.com", department: "产品一组", departmentId: 11, role: "产品经理", salary: 18000 },
  { id: 5, name: "钱七", age: 29, email: "qianqi@example.com", department: "设计组", departmentId: 13, role: "UI设计师", salary: 14000 },
  { id: 6, name: "孙八", age: 31, email: "sunba@example.com", department: "市场运营组", departmentId: 14, role: "运营经理", salary: 16000 },
  { id: 7, name: "周九", age: 27, email: "zhoujiu@example.com", department: "财务一组", departmentId: 17, role: "财务专员", salary: 13000 },
  { id: 8, name: "吴十", age: 30, email: "wushi@example.com", department: "招聘组", departmentId: 19, role: "HR专员", salary: 11000 },
  { id: 9, name: "郑十一", age: 26, email: "zheng11@example.com", department: "React小组", departmentId: 21, role: "前端工程师", salary: 16000 },
  { id: 10, name: "王十二", age: 33, email: "wang12@example.com", department: "Java小组", departmentId: 24, role: "后端架构师", salary: 25000 },
];

// ========================================
// 商品数据
// ========================================

export const products = [
  { id: 1, name: "iPhone 15 Pro", category: "手机", price: 7999, stock: 100, sales: 523, rating: 4.8 },
  { id: 2, name: "MacBook Pro 14", category: "电脑", price: 14999, stock: 50, sales: 234, rating: 4.9 },
  { id: 3, name: "AirPods Pro", category: "配件", price: 1799, stock: 200, sales: 1024, rating: 4.7 },
  { id: 4, name: "iPad Air", category: "平板", price: 4599, stock: 80, sales: 345, rating: 4.6 },
  { id: 5, name: "Apple Watch", category: "手表", price: 2999, stock: 120, sales: 456, rating: 4.5 },
  { id: 6, name: "Magic Keyboard", category: "配件", price: 999, stock: 150, sales: 234, rating: 4.4 },
  { id: 7, name: "Studio Display", category: "显示器", price: 11499, stock: 30, sales: 89, rating: 4.3 },
  { id: 8, name: "HomePod mini", category: "音响", price: 749, stock: 180, sales: 567, rating: 4.2 },
];

// ========================================
// 订单数据
// ========================================

export const orders = [
  { id: "ORD001", userId: 1, productId: 1, quantity: 1, total: 7999, status: "completed", createTime: "2024-01-15 10:30:00" },
  { id: "ORD002", userId: 2, productId: 2, quantity: 1, total: 14999, status: "pending", createTime: "2024-01-16 14:20:00" },
  { id: "ORD003", userId: 3, productId: 3, quantity: 2, total: 3598, status: "shipped", createTime: "2024-01-17 09:15:00" },
  { id: "ORD004", userId: 4, productId: 4, quantity: 1, total: 4599, status: "completed", createTime: "2024-01-18 16:45:00" },
  { id: "ORD005", userId: 5, productId: 5, quantity: 3, total: 8997, status: "cancelled", createTime: "2024-01-19 11:00:00" },
];

// ========================================
// 菜单树数据
// ========================================

export const menuTree = [
  { id: 1, name: "系统管理", icon: "setting", path: "/system", parentId: 0, sort: 1 },
  { id: 2, name: "用户管理", icon: "user", path: "/system/user", parentId: 1, sort: 1 },
  { id: 3, name: "角色管理", icon: "role", path: "/system/role", parentId: 1, sort: 2 },
  { id: 4, name: "权限管理", icon: "permission", path: "/system/permission", parentId: 1, sort: 3 },
  { id: 5, name: "菜单管理", icon: "menu", path: "/system/menu", parentId: 1, sort: 4 },
  { id: 6, name: "业务管理", icon: "business", path: "/business", parentId: 0, sort: 2 },
  { id: 7, name: "订单管理", icon: "order", path: "/business/order", parentId: 6, sort: 1 },
  { id: 8, name: "商品管理", icon: "product", path: "/business/product", parentId: 6, sort: 2 },
  { id: 9, name: "库存管理", icon: "stock", path: "/business/stock", parentId: 6, sort: 3 },
  { id: 10, name: "订单列表", icon: "list", path: "/business/order/list", parentId: 7, sort: 1 },
  { id: 11, name: "订单统计", icon: "chart", path: "/business/order/stats", parentId: 7, sort: 2 },
  { id: 12, name: "商品列表", icon: "list", path: "/business/product/list", parentId: 8, sort: 1 },
  { id: 13, name: "商品分类", icon: "category", path: "/business/product/category", parentId: 8, sort: 2 },
  { id: 14, name: "数据统计", icon: "chart", path: "/statistics", parentId: 0, sort: 3 },
  { id: 15, name: "销售统计", icon: "sales", path: "/statistics/sales", parentId: 14, sort: 1 },
  { id: 16, name: "用户统计", icon: "users", path: "/statistics/users", parentId: 14, sort: 2 },
];

// ========================================
// 地区树数据
// ========================================

export const regionTree = [
  { id: 1, name: "中国", code: "CN", parentId: 0, level: 1 },
  { id: 2, name: "北京市", code: "BJ", parentId: 1, level: 2 },
  { id: 3, name: "上海市", code: "SH", parentId: 1, level: 2 },
  { id: 4, name: "广东省", code: "GD", parentId: 1, level: 2 },
  { id: 5, name: "浙江省", code: "ZJ", parentId: 1, level: 2 },
  { id: 6, name: "江苏省", code: "JS", parentId: 1, level: 2 },
  { id: 7, name: "东城区", code: "DC", parentId: 2, level: 3 },
  { id: 8, name: "西城区", code: "XC", parentId: 2, level: 3 },
  { id: 9, name: "朝阳区", code: "CY", parentId: 2, level: 3 },
  { id: 10, name: "海淀区", code: "HD", parentId: 2, level: 3 },
  { id: 11, name: "黄浦区", code: "HP", parentId: 3, level: 3 },
  { id: 12, name: "徐汇区", code: "XH", parentId: 3, level: 3 },
  { id: 13, name: "浦东新区", code: "PD", parentId: 3, level: 3 },
  { id: 14, name: "广州市", code: "GZ", parentId: 4, level: 3 },
  { id: 15, name: "深圳市", code: "SZ", parentId: 4, level: 3 },
  { id: 16, name: "杭州市", code: "HZ", parentId: 5, level: 3 },
  { id: 17, name: "宁波市", code: "NB", parentId: 5, level: 3 },
  { id: 18, name: "南京市", code: "NJ", parentId: 6, level: 3 },
  { id: 19, name: "苏州市", code: "SU", parentId: 6, level: 3 },
];

// ========================================
// 分类树数据
// ========================================

export const categoryTree = [
  { id: 1, name: "电子产品", parentId: 0 },
  { id: 2, name: "服装", parentId: 0 },
  { id: 3, name: "食品", parentId: 0 },
  { id: 4, name: "手机", parentId: 1 },
  { id: 5, name: "电脑", parentId: 1 },
  { id: 6, name: "配件", parentId: 1 },
  { id: 7, name: "男装", parentId: 2 },
  { id: 8, name: "女装", parentId: 2 },
  { id: 9, name: "童装", parentId: 2 },
  { id: 10, name: "零食", parentId: 3 },
  { id: 11, name: "饮料", parentId: 3 },
  { id: 12, name: "水果", parentId: 3 },
  { id: 13, name: "iPhone", parentId: 4 },
  { id: 14, name: "Android", parentId: 4 },
  { id: 15, name: "笔记本", parentId: 5 },
  { id: 16, name: "台式机", parentId: 5 },
  { id: 17, name: "耳机", parentId: 6 },
  { id: 18, name: "充电器", parentId: 6 },
];

// ========================================
// 随机数据生成函数
// ========================================

export function generateRandomUser(count = 10) {
  const names = ["张", "李", "王", "赵", "钱", "孙", "周", "吴", "郑", "冯"];
  const departments = ["技术部", "产品部", "运营部", "财务部", "人事部"];
  const roles = ["工程师", "经理", "主管", "总监", "专员"];

  const users = [];
  for (let i = 1; i <= count; i++) {
    users.push({
      id: i,
      name: names[Math.floor(Math.random() * names.length)] + i,
      age: Math.floor(Math.random() * 30) + 20,
      email: `user${i}@example.com`,
      department: departments[Math.floor(Math.random() * departments.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
      salary: Math.floor(Math.random() * 20000) + 5000,
    });
  }
  return users;
}

export function generateRandomTree(depth = 3, breadth = 3, currentDepth = 1, parentId = 0, startId = 1) {
  const tree = [];
  let id = startId;

  for (let i = 0; i < breadth; i++) {
    const node = {
      id: id,
      name: `节点${id}`,
      parentId: parentId,
      level: currentDepth,
    };
    tree.push(node);
    id++;

    if (currentDepth < depth) {
      const children = generateRandomTree(depth, breadth, currentDepth + 1, node.id, id);
      tree.push(...children);
      id += children.length;
    }
  }

  return tree;
}

// ========================================
// 复杂嵌套对象（用于深拷贝测试）
// ========================================

export const complexObject = {
  name: "测试对象",
  version: "1.0.0",
  metadata: {
    author: "开发者",
    createTime: "2024-01-01",
    tags: ["test", "mock", "data"],
  },
  config: {
    database: {
      host: "localhost",
      port: 3306,
      username: "root",
      password: "password",
    },
    cache: {
      enabled: true,
      ttl: 3600,
    },
  },
  items: [
    { id: 1, name: "项目1", value: 100 },
    { id: 2, name: "项目2", value: 200 },
    { id: 3, name: "项目3", value: 300 },
  ],
  nested: {
    level1: {
      level2: {
        level3: {
          level4: {
            value: "深层嵌套值",
          },
        },
      },
    },
  },
};

// ========================================
// 导出所有 mock 数据
// ========================================

export default {
  organizationTree,
  users,
  products,
  orders,
  menuTree,
  regionTree,
  categoryTree,
  complexObject,
  generateRandomUser,
  generateRandomTree,
};
