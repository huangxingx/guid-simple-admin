<template>
  <div class="user-layout">
    <router-view />
  </div>
</template>

<style scoped lang="less">
.user-layout {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
