<template>
  <el-dialog
    v-model="visible"
    :title="title"
    width="480px"
    :close-on-click-modal="false"
    @closed="handleClosed"
  >
    <div class="review-form">
      <div class="rating-section">
        <label class="form-label">综合评分</label>
        <el-rate v-model="rating" :max="5" size="large" show-text :texts="ratingTexts" text-color="#ff9900" />
      </div>

      <div class="content-section">
        <label class="form-label">评价内容 <span class="optional">（选填）</span></label>
        <el-input
          v-model="content"
          type="textarea"
          :rows="4"
          maxlength="200"
          show-word-limit
          placeholder="分享您的真实体验，帮助他人做出更好的决策..."
        />
      </div>
    </div>

    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" :disabled="!canSubmit" @click="handleSubmit">提交评价</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useReviewsStore } from '../stores/reviews'

const props = defineProps({
  modelValue: Boolean,
  order: Object
})

const emit = defineEmits(['update:modelValue', 'success'])

const reviewsStore = useReviewsStore()

const visible = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

const title = computed(() => {
  if (!props.order) return '发表评价'
  return `评价 ${props.order.itemName || ''}`
})

const rating = ref(5)
const content = ref('')

const ratingTexts = ['很差', '较差', '一般', '满意', '非常满意']

const canSubmit = computed(() => rating.value >= 1)

watch(() => props.modelValue, (v) => {
  if (v) {
    rating.value = 5
    content.value = ''
  }
})

function handleClosed() {
  rating.value = 5
  content.value = ''
}

function handleSubmit() {
  if (!props.order) return
  reviewsStore.addReview({
    orderId: props.order.id,
    itemId: props.order.itemId,
    itemType: props.order.type,
    itemName: props.order.itemName,
    rating: rating.value,
    content: content.value.trim(),
    userName: props.order.passenger?.name || '匿名用户'
  })
  ElMessage.success('评价提交成功，感谢您的反馈！')
  emit('success')
  visible.value = false
}
</script>

<style scoped lang="scss">
.review-form {
  padding: 8px 0;
  .form-label {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 10px;
    .optional {
      font-weight: 400;
      color: #909399;
      font-size: 12px;
    }
  }
  .rating-section {
    margin-bottom: 20px;
    :deep(.el-rate) { display: inline-flex; }
  }
  .content-section {
    :deep(.el-textarea__inner) { resize: none; }
  }
}
</style>
