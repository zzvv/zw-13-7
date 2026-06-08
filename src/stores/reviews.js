import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useReviewsStore = defineStore('reviews', () => {
  const reviews = ref(JSON.parse(localStorage.getItem('reviews') || '[]'))

  const addReview = (review) => {
    const newReview = {
      ...review,
      id: 'REV' + Date.now().toString(36).toUpperCase(),
      createTime: new Date().toISOString()
    }
    reviews.value.unshift(newReview)
    persist()
    return newReview
  }

  const getReviewsByItem = (itemId, itemType) => {
    return reviews.value.filter(r => r.itemId === itemId && r.itemType === itemType)
  }

  const getReviewSummary = (itemId, itemType) => {
    const itemReviews = getReviewsByItem(itemId, itemType)
    if (itemReviews.length === 0) {
      return { rating: 0, reviewCount: 0, latestReview: null }
    }
    const latest = itemReviews[0]
    return {
      rating: latest.rating,
      reviewCount: itemReviews.length,
      latestReview: latest
    }
  }

  const getReviewByOrder = (orderId) => {
    return reviews.value.find(r => r.orderId === orderId) || null
  }

  const persist = () => {
    localStorage.setItem('reviews', JSON.stringify(reviews.value))
  }

  return {
    reviews,
    addReview,
    getReviewsByItem,
    getReviewSummary,
    getReviewByOrder
  }
})
