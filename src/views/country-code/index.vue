<template>
  <div class="country-code-management">
    <!-- 搜索栏 -->
    <a-card :bordered="false" class="search-card">
      <a-form layout="inline" :model="searchForm">
        <a-form-item label="国家码">
          <a-input
            v-model:value="searchForm.code"
            placeholder="请输入国家码"
            style="width: 100px"
            allow-clear
          />
        </a-form-item>
        <a-form-item label="国家名称">
          <a-input
            v-model:value="searchForm.nameZh"
            placeholder="请输入国家名称"
            allow-clear
          />
        </a-form-item>
        <a-form-item label="洲别">
          <a-select
            v-model:value="searchForm.continent"
            placeholder="请选择洲别"
            allow-clear
            style="width: 120px"
          >
            <a-select-option value="亚洲">亚洲</a-select-option>
            <a-select-option value="欧洲">欧洲</a-select-option>
            <a-select-option value="美洲">美洲</a-select-option>
            <a-select-option value="非洲">非洲</a-select-option>
            <a-select-option value="大洋洲">大洋洲</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item>
          <a-space>
            <a-button type="primary" @click="handleSearch">
              <SearchOutlined /> 搜索
            </a-button>
            <a-button @click="handleReset">
              <ReloadOutlined /> 重置
            </a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-card>

    <!-- 数据表格 -->
    <a-card :bordered="false" class="table-card">
      <template #title>
        <a-space>
          <a-button type="primary" @click="handleCreate">
            <PlusOutlined /> 新增国家码
          </a-button>
          <a-button danger :disabled="!selectedRowKeys.length" @click="handleBatchDelete">
            <DeleteOutlined /> 批量删除
          </a-button>
        </a-space>
      </template>

      <a-table
        :columns="columns"
        :data-source="tableData"
        :loading="loading"
        :pagination="pagination"
        :row-selection="{ selectedRowKeys, onChange: onSelectChange }"
        :row-key="'id'"
        @change="handleTableChange"
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'status'">
            <a-tag :color="record.status === 1 ? 'green' : 'red'">
              {{ record.status === 1 ? '正常' : '禁用' }}
            </a-tag>
          </template>
          <template v-if="column.key === 'action'">
            <a-space>
              <a-button type="link" size="small" @click="handleEdit(record)">编辑</a-button>
              <a-popconfirm
                title="确定删除此国家码吗？"
                @confirm="handleDelete(record.id)"
              >
                <a-button type="link" size="small" danger>删除</a-button>
              </a-popconfirm>
            </a-space>
          </template>
        </template>
      </a-table>
    </a-card>

    <!-- 创建/编辑对话框 -->
    <a-modal
      v-model:open="modalVisible"
      :title="modalTitle"
      :confirm-loading="modalLoading"
      @ok="handleModalOk"
      @cancel="handleModalCancel"
    >
      <a-form
        ref="modalFormRef"
        :model="modalForm"
        :label-col="{ span: 6 }"
        :wrapper-col="{ span: 16 }"
      >
        <a-form-item
          label="国家码"
          name="code"
          :rules="[
            { required: true, message: '国家码不能为空' },
            { pattern: /^[A-Z]{2}$/, message: '国家码应为 2 位大写字母' }
          ]"
        >
          <a-input v-model:value="modalForm.code" placeholder="如：US" maxlength="2" />
        </a-form-item>
        <a-form-item
          label="国家名称 (中)"
          name="nameZh"
          :rules="[{ required: true, message: '国家名称（中文）不能为空' }]"
        >
          <a-input v-model:value="modalForm.nameZh" placeholder="如：美国" />
        </a-form-item>
        <a-form-item
          label="国家名称 (英)"
          name="nameEn"
          :rules="[{ required: true, message: '国家名称（英文）不能为空' }]"
        >
          <a-input v-model:value="modalForm.nameEn" placeholder="如：United States" />
        </a-form-item>
        <a-form-item label="国际区号" name="callingCode">
          <a-input v-model:value="modalForm.callingCode" placeholder="如：+1" />
        </a-form-item>
        <a-form-item
          label="货币代码"
          name="currencyCode"
          :rules="[{ pattern: /^[A-Z]{3}$/, message: '货币代码应为 3 位大写字母' }]"
        >
          <a-input v-model:value="modalForm.currencyCode" placeholder="如：USD" maxlength="3" />
        </a-form-item>
        <a-form-item label="洲别" name="continent">
          <a-select v-model:value="modalForm.continent" placeholder="请选择洲别">
            <a-select-option value="亚洲">亚洲</a-select-option>
            <a-select-option value="欧洲">欧洲</a-select-option>
            <a-select-option value="美洲">美洲</a-select-option>
            <a-select-option value="非洲">非洲</a-select-option>
            <a-select-option value="大洋洲">大洋洲</a-select-option>
          </a-select>
        </a-form-item>
        <a-form-item label="排序" name="sort">
          <a-input-number v-model:value="modalForm.sort" :min="0" style="width: 100%" />
        </a-form-item>
        <a-form-item label="状态" name="status">
          <a-radio-group v-model:value="modalForm.status">
            <a-radio :value="1">正常</a-radio>
            <a-radio :value="0">禁用</a-radio>
          </a-radio-group>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { message, type FormInstance } from 'ant-design-vue'
import {
  SearchOutlined,
  ReloadOutlined,
  PlusOutlined,
  DeleteOutlined
} from '@ant-design/icons-vue'
import {
  listCountryCodesApi,
  createCountryCodeApi,
  updateCountryCodeApi,
  deleteCountryCodeApi,
  batchDeleteCountryCodesApi,
  type CountryCodeVO,
  type CountryCodeCreateParams,
  type CountryCodeUpdateParams
} from '@/api/country-code'

interface TableItem extends CountryCodeVO {}

const loading = ref(false)
const tableData = ref<TableItem[]>([])
const selectedRowKeys = ref<number[]>([])
const modalVisible = ref(false)
const modalLoading = ref(false)
const modalTitle = ref('新增国家码')
const modalFormRef = ref<FormInstance>()

const searchForm = reactive({
  code: '',
  nameZh: '',
  continent: undefined as string | undefined
})

const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `共 ${total} 条`
})

const columns = [
  { title: '国家码', dataIndex: 'code', key: 'code', width: 100 },
  { title: '国家名称', dataIndex: 'nameZh', key: 'nameZh' },
  { title: '英文名', dataIndex: 'nameEn', key: 'nameEn', width: 150 },
  { title: '国际区号', dataIndex: 'callingCode', key: 'callingCode', width: 100 },
  { title: '货币', dataIndex: 'currencyCode', key: 'currencyCode', width: 80 },
  { title: '洲别', dataIndex: 'continent', key: 'continent', width: 80 },
  { title: '排序', dataIndex: 'sort', key: 'sort', width: 60 },
  { title: '状态', dataIndex: 'status', key: 'status', width: 80 },
  { title: '操作', key: 'action', width: 150, fixed: 'right' }
]

const modalForm = reactive<CountryCodeCreateParams & { id?: number }>({
  code: '',
  nameZh: '',
  nameEn: '',
  callingCode: '',
  currencyCode: '',
  continent: '',
  sort: 0,
  status: 1
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await listCountryCodesApi({
      current: pagination.current,
      size: pagination.pageSize,
      code: searchForm.code,
      nameZh: searchForm.nameZh,
      continent: searchForm.continent
    })
    tableData.value = res.records
    pagination.total = res.total
  } catch (error: any) {
    message.error(error.message || '加载失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  pagination.current = 1
  fetchData()
}

const handleReset = () => {
  searchForm.code = ''
  searchForm.nameZh = ''
  searchForm.continent = undefined
  handleSearch()
}

const handleTableChange = (pag: any) => {
  pagination.current = pag.current
  pagination.pageSize = pag.pageSize
  fetchData()
}

const onSelectChange = (keys: number[]) => {
  selectedRowKeys.value = keys
}

const handleCreate = () => {
  modalTitle.value = '新增国家码'
  Object.assign(modalForm, {
    code: '',
    nameZh: '',
    nameEn: '',
    callingCode: '',
    currencyCode: '',
    continent: '',
    sort: 0,
    status: 1
  })
  modalVisible.value = true
}

const handleEdit = (record: TableItem) => {
  modalTitle.value = '编辑国家码'
  Object.assign(modalForm, {
    id: record.id,
    code: record.code,
    nameZh: record.nameZh,
    nameEn: record.nameEn,
    callingCode: record.callingCode || '',
    currencyCode: record.currencyCode || '',
    continent: record.continent || '',
    sort: record.sort,
    status: record.status
  })
  modalVisible.value = true
}

const handleDelete = async (id: number) => {
  try {
    await deleteCountryCodeApi(id)
    message.success('删除成功')
    fetchData()
  } catch (error: any) {
    message.error(error.message || '删除失败')
  }
}

const handleBatchDelete = async () => {
  try {
    await batchDeleteCountryCodesApi(selectedRowKeys.value as number[])
    message.success('批量删除成功')
    selectedRowKeys.value = []
    fetchData()
  } catch (error: any) {
    message.error(error.message || '批量删除失败')
  }
}

const handleModalOk = async () => {
  try {
    await modalFormRef.value?.validate()
    modalLoading.value = true

    if (modalForm.id) {
      await updateCountryCodeApi(modalForm as CountryCodeUpdateParams)
      message.success('更新成功')
    } else {
      await createCountryCodeApi(modalForm)
      message.success('创建成功')
    }

    modalVisible.value = false
    fetchData()
  } catch (error: any) {
    if (error?.message && !error.message.includes('validate')) {
      message.error(error.message || '操作失败')
    }
  } finally {
    modalLoading.value = false
  }
}

const handleModalCancel = () => {
  modalVisible.value = false
  modalFormRef.value?.resetFields()
}

onMounted(() => {
  fetchData()
})
</script>

<style scoped lang="less">
.country-code-management {
  .search-card {
    margin-bottom: 16px;
  }

  .table-card {
    :deep(.ant-card-body) {
      padding: 16px;
    }
  }
}
</style>
