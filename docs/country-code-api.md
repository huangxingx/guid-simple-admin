# 国家码映射 API

## 接口列表

### 1. 创建国家码

**请求**

```
POST /api/country-codes
Content-Type: application/json
```

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| code | string | 是 | 国家码（ISO 3166-1 二位字母码，如 CN/US） |
| nameZh | string | 是 | 国家名称（中文） |
| nameEn | string | 是 | 国家名称（英文） |
| callingCode | string | 否 | 国际区号（如 +86） |
| currencyCode | string | 否 | 货币代码（ISO 4217 三位字母码） |
| continent | string | 否 | 洲别（Asia/Europe/Americas/Africa/Oceania） |
| sort | integer | 否 | 排序字段（数值越小越靠前） |
| status | integer | 否 | 状态（0-禁用，1-正常），默认 1 |

**请求示例**

```json
{
  "code": "TH",
  "nameZh": "泰国",
  "nameEn": "Thailand",
  "callingCode": "+66",
  "currencyCode": "THB",
  "continent": "Asia",
  "sort": 16,
  "status": 1
}
```

**响应示例**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1000000000000000116,
    "code": "TH",
    "nameZh": "泰国",
    "nameEn": "Thailand",
    "callingCode": "+66",
    "currencyCode": "THB",
    "continent": "Asia",
    "sort": 16,
    "status": 1,
    "statusDesc": "正常",
    "createTime": "2026-03-08 10:00:00",
    "updateTime": "2026-03-08 10:00:00"
  }
}
```

---

### 2. 删除国家码

**请求**

```
POST /api/country-codes/delete/{id}
```

**路径参数**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | long | 国家码 ID |

**响应示例**

```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

---

### 3. 批量删除国家码

**请求**

```
POST /api/country-codes/batchDelete
Content-Type: application/json
```

**请求参数**

ID 列表数组

**请求示例**

```json
[1000000000000000116, 1000000000000000117]
```

**响应示例**

```json
{
  "code": 200,
  "message": "success",
  "data": null
}
```

---

### 4. 更新国家码

**请求**

```
POST /api/country-codes/update
Content-Type: application/json
```

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| id | long | 是 | 国家码 ID |
| nameZh | string | 是 | 国家名称（中文） |
| nameEn | string | 是 | 国家名称（英文） |
| callingCode | string | 否 | 国际区号 |
| currencyCode | string | 否 | 货币代码 |
| continent | string | 否 | 洲别 |
| sort | integer | 否 | 排序字段 |
| status | integer | 否 | 状态 |

**请求示例**

```json
{
  "id": 1000000000000000116,
  "nameZh": "泰王国",
  "nameEn": "Kingdom of Thailand",
  "callingCode": "+66",
  "currencyCode": "THB",
  "continent": "Asia",
  "sort": 16,
  "status": 1
}
```

**注意**：国家码 `code` 字段不支持修改

---

### 5. 查询国家码详情

**请求**

```
GET /api/country-codes/{id}
```

**路径参数**

| 字段 | 类型 | 说明 |
|------|------|------|
| id | long | 国家码 ID |

**响应示例**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "id": 1000000000000000101,
    "code": "CN",
    "nameZh": "中国",
    "nameEn": "China",
    "callingCode": "+86",
    "currencyCode": "CNY",
    "continent": "Asia",
    "sort": 1,
    "status": 1,
    "statusDesc": "正常",
    "createTime": "2026-03-08 00:00:00",
    "updateTime": "2026-03-08 00:00:00"
  }
}
```

---

### 6. 分页查询国家码列表

**请求**

```
POST /api/country-codes/list
Content-Type: application/json
```

**请求参数**

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| code | string | 否 | 国家码（精确匹配） |
| nameZh | string | 否 | 国家名称中文（模糊匹配） |
| nameEn | string | 否 | 国家名称英文（模糊匹配） |
| continent | string | 否 | 洲别（精确匹配） |
| status | integer | 否 | 状态 |
| pageNum | integer | 否 | 页码，默认 1 |
| pageSize | integer | 否 | 每页数量，默认 10 |

**请求示例**

```json
{
  "continent": "Asia",
  "status": 1,
  "pageNum": 1,
  "pageSize": 10
}
```

**响应示例**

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
        "id": 1000000000000000101,
        "code": "CN",
        "nameZh": "中国",
        "nameEn": "China",
        "callingCode": "+86",
        "currencyCode": "CNY",
        "continent": "Asia",
        "sort": 1,
        "status": 1,
        "statusDesc": "正常",
        "createTime": "2026-03-08 00:00:00",
        "updateTime": "2026-03-08 00:00:00"
      },
      ...
    ]
  }
}
```

---

## 错误码

| 错误码 | 说明 |
|--------|------|
| 200 | 成功 |
| 500 | 服务器内部错误 |
| 400 | 请求参数错误 |
| 500 | 国家码已存在 |
| 500 | 国家码不存在 |

---

## 数据字典

### 洲别（continent）

| 值 | 说明 |
|------|------|
| Asia | 亚洲 |
| Europe | 欧洲 |
| Americas | 美洲 |
| Africa | 非洲 |
| Oceania | 大洋洲 |

### 状态（status）

| 值 | 说明 |
|------|------|
| 0 | 禁用 |
| 1 | 正常 |
