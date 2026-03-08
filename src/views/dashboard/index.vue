<template>
  <div class="dashboard">
    <a-row :gutter="16">
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="用户总数" :value="userTotal">
            <template #prefix>
              <UserOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="在线用户" :value="onlineUsers">
            <template #prefix>
              <ThunderboltOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="今日新增" :value="todayNew">
            <template #prefix>
              <ArrowUpOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
      <a-col :span="6">
        <a-card :bordered="false">
          <a-statistic title="系统状态" :value="99.9" suffix="%">
            <template #prefix>
              <SafetyOutlined />
            </template>
          </a-statistic>
        </a-card>
      </a-col>
    </a-row>

    <a-card :bordered="false" style="margin-top: 16px">
      <template #title>欢迎使用 GUID 管理后台</template>
      <p>这是一个基于 Vue 3 + TypeScript + Ant Design Vue 5 的简化管理后台。</p>
      <p>主要功能包括：</p>
      <ul>
        <li>用户认证（登录/登出/刷新令牌）</li>
        <li>用户管理（增删改查/批量操作）</li>
        <li>国际化支持（中文/英文）</li>
        <li>响应式布局</li>
      </ul>
    </a-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  UserOutlined,
  ThunderboltOutlined,
  ArrowUpOutlined,
  SafetyOutlined
} from '@ant-design/icons-vue'

const userTotal = ref(1024)
const onlineUsers = ref(89)
const todayNew = ref(12)
</script>

<style scoped lang="less">
.dashboard {
  ul {
    list-style: disc;
    margin-left: 20px;
  }
}
</style>
