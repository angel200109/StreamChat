import { ref, computed, onMounted, onUnmounted } from 'vue'

export function useResponsive() {
  const screenWidth = ref(window.innerWidth)

  // 响应式断点
  const breakpoints = {
    xs: 480,
    sm: 768,
    md: 1024,
    lg: 1280,
    xl: 1440,
    xxl: 1920
  }

  // 响应式状态
  const isMobile = computed(() => screenWidth.value < breakpoints.sm)
  const isTablet = computed(() =>
    screenWidth.value >= breakpoints.sm && screenWidth.value < breakpoints.md
  )
  const isDesktop = computed(() => screenWidth.value >= breakpoints.md)
  const isLargeDesktop = computed(() => screenWidth.value >= breakpoints.xl)

  // 响应式类名
  const responsiveClass = computed(() => ({
    'is-mobile': isMobile.value,
    'is-tablet': isTablet.value,
    'is-desktop': isDesktop.value,
    'is-large-desktop': isLargeDesktop.value
  }))

  // 更新屏幕宽度
  const updateScreenWidth = () => {
    screenWidth.value = window.innerWidth
  }

  // 获取当前断点
  const currentBreakpoint = computed(() => {
    if (screenWidth.value < breakpoints.xs) return 'xs'
    if (screenWidth.value < breakpoints.sm) return 'xs'
    if (screenWidth.value < breakpoints.md) return 'sm'
    if (screenWidth.value < breakpoints.lg) return 'md'
    if (screenWidth.value < breakpoints.xl) return 'lg'
    if (screenWidth.value < breakpoints.xxl) return 'xl'
    return 'xxl'
  })

  onMounted(() => {
    window.addEventListener('resize', updateScreenWidth)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateScreenWidth)
  })

  return {
    screenWidth,
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    responsiveClass,
    currentBreakpoint,
    breakpoints
  }
}