# 用户管理 API 文档

## 概述

用户管理模块提供用户信息的增删查改功能，所有接口只使用 GET 和 POST 方法。

**基础路径**: `/api/users`

---

## 接口列表

### 1. 创建用户

**接口**: `POST /api/users`

**描述**: 新增一个用户

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| username | string | 是 | 用户名，唯一 | zhangsan |
| email | string | 否 | 邮箱 | zhangsan@example.com |
| phone | string | 否 | 手机号 | 13800138000 |
| status | integer | 否 | 状态：0-禁用，1-正常 | 1 |

**请求示例**:
```json
{
  "username": "zhangsan",
  "email": "zhangsan@example.com",
  "phone": "13800138000",
  "status": 1
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1000000000000000001,
    "username": "zhangsan",
    "email": "zhangsan@example.com",
    "phone": "13800138000",
    "status": 1,
    "statusDesc": "正常",
    "createTime": "2026-03-07 10:00:00",
    "updateTime": "2026-03-07 10:00:00"
  }
}
```

---

### 2. 删除用户

**接口**: `POST /api/users/delete/{id}`

**描述**: 根据 ID 删除单个用户

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| id | long | 是 | 用户 ID | 1000000000000000001 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

---

### 3. 批量删除用户

**接口**: `POST /api/users/batchDelete`

**描述**: 批量删除多个用户

**请求体**:

| 参数名 | 类型 | 必填 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| - | array<long> | 是 | 用户 ID 列表 | [1000000000000000001, 1000000000000000002] |

**请求示例**:
```json
[1000000000000000001, 1000000000000000002]
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

---

### 4. 更新用户

**接口**: `POST /api/users/update`

**描述**: 根据 ID 更新用户信息

**请求参数**:

| 字段名 | 类型 | 必填 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| id | long | 是 | 用户 ID | 1000000000000000001 |
| email | string | 否 | 邮箱 | updated@example.com |
| phone | string | 否 | 手机号 | 13900139000 |
| status | integer | 否 | 状态：0-禁用，1-正常 | 1 |

**请求示例**:
```json
{
  "id": 1000000000000000001,
  "email": "updated@example.com",
  "phone": "13900139000",
  "status": 1
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1000000000000000001,
    "username": "zhangsan",
    "email": "updated@example.com",
    "phone": "13900139000",
    "status": 1,
    "statusDesc": "正常",
    "createTime": "2026-03-07 10:00:00",
    "updateTime": "2026-03-07 11:00:00"
  }
}
```

---

### 5. 查询用户详情

**接口**: `GET /api/users/{id}`

**描述**: 根据 ID 查询用户详细信息

**路径参数**:

| 参数名 | 类型 | 必填 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- |
| id | long | 是 | 用户 ID | 1000000000000000001 |

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1000000000000000001,
    "username": "zhangsan",
    "email": "zhangsan@example.com",
    "phone": "13800138000",
    "status": 1,
    "statusDesc": "正常",
    "createTime": "2026-03-07 10:00:00",
    "updateTime": "2026-03-07 10:00:00"
  }
}
```

---

### 6. 分页查询用户列表

**接口**: `POST /api/users/list`

**描述**: 根据条件分页查询用户列表

**请求体**:

| 参数名 | 类型 | 必填 | 默认值 | 描述 | 示例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| username | string | 否 | - | 用户名（模糊查询） | zhang |
| phone | string | 否 | - | 手机号 | 13800138000 |
| status | integer | 否 | - | 状态：0-禁用，1-正常 | 1 |
| pageNum | integer | 否 | 1 | 页码 | 1 |
| pageSize | integer | 否 | 10 | 每页数量 | 10 |

**请求示例**:
```json
{
  "username": "zhang",
  "pageNum": 1,
  "pageSize": 10
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "current": 1,
    "size": 10,
    "total": 5,
    "records": [
      {
        "id": 1000000000000000001,
        "username": "zhangsan",
        "email": "zhangsan@example.com",
        "phone": "13800138000",
        "status": 1,
        "statusDesc": "正常",
        "createTime": "2026-03-07 10:00:00",
        "updateTime": "2026-03-07 10:00:00"
      }
    ]
  }
}
```

---

## 错误码说明

| 错误码 | 描述 | 处理建议 |
| :--- | :--- | :--- |
| 200 | 成功 | - |
| 400 | 参数错误 | 检查请求参数格式 |
| 500 | 用户不存在 | 检查用户 ID 是否正确 |
| 500 | 用户名已存在 | 更换用户名 |
| 500 | 系统繁忙，请稍后重试 | 联系技术支持 |

---

## 业务时序图

### 创建用户流程

```mermaid
sequenceDiagram
    participant C as Client
    participant CTL as UserController
    participant SVC as UserService
    participant RPO as UserRepository
    participant DB as Database

    C->>CTL: POST /api/users
    CTL->>SVC: createUser(request)
    SVC->>RPO: selectByUsername(username)
    RPO->>DB: SELECT * FROM user WHERE username=?
    DB-->>RPO: 返回结果
    RPO-->>SVC: 用户对象/null

    alt 用户已存在
        SVC-->>CTL: throw AppException
        CTL-->>C: 返回错误响应
    else 用户不存在
        SVC->>RPO: insert(user)
        RPO->>DB: INSERT INTO user...
        DB-->>RPO: 影响行数
        RPO-->>SVC: 成功
        SVC->>SVC: convertToVO
        SVC-->>CTL: UserVO
        CTL-->>C: 返回成功响应
    end
```

### 查询用户流程

```mermaid
sequenceDiagram
    participant C as Client
    participant CTL as UserController
    participant SVC as UserService
    participant RPO as UserRepository
    participant DB as Database

    C->>CTL: POST /api/users/list
    CTL->>SVC: listUsers(request)
    SVC->>RPO: selectPage(wrapper, pageNum, pageSize)
    RPO->>DB: SELECT * FROM user WHERE... LIMIT ?
    DB-->>RPO: 分页结果
    RPO-->>SVC: Page<User>
    SVC->>SVC: convertToVO
    SVC-->>CTL: Page<UserVO>
    CTL-->>C: 返回成功响应
```
