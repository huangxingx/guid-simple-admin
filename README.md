# GUID Simple Admin

基于 Vue 3 + TypeScript + Ant Design Vue 5 的简化管理后台。

## 技术栈

- **框架**: Vue 3.4 + TypeScript
- **构建工具**: Vite 5
- **UI 框架**: Ant Design Vue 5
- **路由**: Vue Router 4
- **状态管理**: Pinia 2
- **HTTP**: Axios 1
- **国际化**: Vue I18n 9
- **单元测试**: Vitest + @vue/test-utils
- **E2E 测试**: Playwright

## 快速开始

### 安装依赖

```bash
pnpm install
```

### 开发

```bash
pnpm dev
```

访问 http://localhost:3000

### 构建

```bash
pnpm build
```

### 测试

```bash
# 单元测试
pnpm test:unit

# E2E 测试
pnpm test:e2e
```

## 默认账号

- 用户名：`admin`
- 密码：`admin123`

## 项目结构

```
src/
├── api/           # API 接口
├── assets/        # 静态资源
├── layouts/       # 布局组件
├── locales/       # 国际化
├── router/        # 路由配置
├── stores/        # Pinia 状态
├── types/         # TS 类型
├── utils/         # 工具函数
├── views/         # 页面组件
├── App.vue        # 根组件
└── main.ts        # 入口文件
```

## 功能列表

- [x] 用户认证（登录/登出/刷新令牌）
- [x] 路由守卫
- [x] 用户管理（增删改查/批量操作）
- [x] 国家码管理（增删改查/批量操作）
- [x] 国际化（中文/英文）
- [x] 响应式布局
- [x] 单元测试
- [x] E2E 测试

## License

MIT
