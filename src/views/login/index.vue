<template>
  <a-card class="login-card" :bordered="false">
    <div class="login-header">
      <h2>{{ t('login.title') }}</h2>
    </div>
    <a-form
      ref="formRef"
      :model="formState"
      :rules="rules"
      @finish="handleLogin"
      layout="vertical"
    >
      <a-form-item name="username" :label="t('login.username')">
        <a-input
          v-model:value="formState.username"
          :placeholder="t('login.placeholder.username')"
          size="large"
        >
          <template #prefix>
            <UserOutlined />
          </template>
        </a-input>
      </a-form-item>
      <a-form-item name="password" :label="t('login.password')">
        <a-input-password
          v-model:value="formState.password"
          :placeholder="t('login.placeholder.password')"
          size="large"
        >
          <template #prefix>
            <LockOutlined />
          </template>
        </a-input-password>
      </a-form-item>
      <a-form-item>
        <a-button
          type="primary"
          htmlType="submit"
          :loading="loading"
          block
          size="large"
        >
          {{ t('login.submit') }}
        </a-button>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { message } from 'ant-design-vue'
import { UserOutlined, LockOutlined } from '@ant-design/icons-vue'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const userStore = useUserStore()

const formRef = ref()
const loading = ref(false)

const formState = reactive({
  username: 'admin',
  password: 'admin123'
})

const rules = {
  username: [
    { required: true, message: t('login.placeholder.username'), trigger: 'blur' }
  ],
  password: [
    { required: true, message: t('login.placeholder.password'), trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  loading.value = true
  try {
    await userStore.login(formState)
    await userStore.getUserInfo()
    message.success(t('message.loginSuccess'))

    // 跳转
    const redirect = route.query.redirect as string
    router.push(redirect || '/')
  } catch (error: any) {
    message.error(error.message || t('message.loginFailed'))
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="less">
.login-card {
  width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 32px;

  h2 {
    margin: 0;
    color: #333;
  }
}
</style>
