# Vue 3 简化管理后台实现计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 创建一个简化的 Vue 3 + Ant Design Vue 管理后台前端，替代复杂的 Vben Admin monorepo 架构，保留核心功能（鉴权、国际化、测试）。

**Architecture:** 单一 Vue 3 应用，使用 Vite 构建，Ant Design Vue 5.x 作为 UI 框架，通过 Axios 连接 Java Spring Boot 后端 API。采用标准的 Controller -> Service -> Repository 分层架构的镜像前端结构：API 层 -> 组件层 -> 工具层。

**Tech Stack:**
- Vue 3.4 + TypeScript + Vite 5
- Ant Design Vue 5.x (UI 组件)
- Vue Router 4.x (路由 + 鉴权守卫)
- Pinia 2.x (状态管理)
- Axios 1.x (HTTP 客户端)
- Vue I18n 9.x (国际化)
- Vitest + @vue/test-utils (单元测试)
- Playwright (E2E 测试)

---

## 后端 API 接口梳理

### 认证相关 (`/api/auth`)

| 方法 | 路径 | 描述 | 请求参数 | 响应 |
|------|------|------|----------|------|
| POST | `/api/auth/login` | 用户登录 | `{username, password}` | `{accessToken, expiresIn}` |
| POST | `/api/auth/logout` | 用户登出 | - | - |
| POST | `/api/auth/refresh` | 刷新令牌 | - | `accessToken` |
| POST | `/api/auth/codes` | 获取权限码 | - | `string[]` |
| POST | `/api/auth/userInfo` | 获取用户信息 | - | `{id, username, realName, roles, ...}` |

### 用户管理 (`/api/users`)

| 方法 | 路径 | 描述 | 请求参数 | 响应 |
|------|------|------|----------|------|
| POST | `/api/users` | 创建用户 | `{username, email, phone, status}` | `UserVO` |
| POST | `/api/users/delete/{id}` | 删除用户 | path: `id` | - |
| POST | `/api/users/batchDelete` | 批量删除 | `ids: number[]` | - |
| POST | `/api/users/update` | 更新用户 | `{id, username, email, phone, status}` | `UserVO` |
| GET | `/api/users/{id}` | 查询详情 | path: `id` | `UserVO` |
| POST | `/api/users/list` | 分页查询 | `{current, size, username?, status?}` | `PageVO<UserVO>` |

### 通用响应格式

```typescript
interface Result<T> {
  code: number;      // 200 成功，其他失败
  message: string;   // 响应消息
  data: T;           // 响应数据
}
```

### 分页响应格式

```typescript
interface PageVO<T> {
  current: number;     // 当前页码
  size: number;        // 每页数量
  total: number;       // 总记录数
  records: T[];        // 数据列表
  pages: number;       // 总页数
}
```

---

## 项目结构

```
guid-simple-admin/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── .env                 # 环境变量
├── .env.development     # 开发环境
├── .env.production      # 生产环境
│
├── src/
│   ├── main.ts          # 入口文件
│   ├── App.vue          # 根组件
│   │
│   ├── api/             # API 层
│   │   ├── request.ts   # Axios 实例配置
│   │   ├── auth.ts      # 认证 API
│   │   └── user.ts      # 用户 API
│   │
│   ├── router/          # 路由配置
│   │   ├── index.ts     # 路由实例
│   │   ├── routes.ts    # 路由定义
│   │   └── guard.ts     # 路由守卫
│   │
│   ├── stores/          # Pinia 状态
│   │   ├── index.ts     # Store 导出
│   │   ├── user.ts      # 用户状态
│   │   └── app.ts       # 应用状态
│   │
│   ├── types/           # TypeScript 类型
│   │   ├── api.d.ts     # API 响应类型
│   │   ├── user.d.ts    # 用户类型
│   │   └── global.d.ts  # 全局类型
│   │
│   ├── utils/           # 工具函数
│   │   ├── auth.ts      # 认证工具
│   │   └── format.ts    # 格式化工具
│   │
│   ├── locales/         # 国际化
│   │   ├── index.ts     # i18n 配置
│   │   ├── zh-CN.ts     # 中文
│   │   └── en-US.ts     # 英文
│   │
│   ├── layouts/         # 布局组件
│   │   ├── BasicLayout.vue
│   │   ├── UserLayout.vue
│   │   └── index.ts
│   │
│   ├── views/           # 页面组件
│   │   ├── login/
│   │   │   └── index.vue
│   │   ├── dashboard/
│   │   │   └── index.vue
│   │   └── user/
│   │       └── index.vue
│   │
│   └── styles/          # 全局样式
│       └── index.less
│
├── tests/
│   ├── unit/            # 单元测试
│   │   ├── api/
│   │   ├── components/
│   │   └── utils/
│   └── e2e/             # E2E 测试
│       └── login.spec.ts
│
└── public/
    └── favicon.ico
```

---

## 实现计划

### Phase 1: 项目初始化 (Tasks 1-3)
- 创建 package.json 和项目结构
- 配置 Vite + TypeScript
- 安装基础依赖

### Phase 2: 核心基础设施 (Tasks 4-8)
- 配置 Vue Router
- 配置 Pinia Store
- 配置 Axios + 拦截器
- 配置 Vue I18n
- 实现认证工具

### Phase 3: UI 框架集成 (Tasks 9-11)
- 安装 Ant Design Vue
- 实现基础布局
- 实现主题切换

### Phase 4: 业务功能 (Tasks 12-17)
- 登录页面
- 用户列表页面
- 用户表单（创建/编辑）
- 路由守卫

### Phase 5: 测试 (Tasks 18-20)
- 配置 Vitest
- 编写单元测试
- 配置 Playwright E2E

---
