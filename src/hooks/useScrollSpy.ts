import { useEffect, useState } from 'react'

/**
 * 依捲動位置回傳目前所在區塊的 id，用於導覽列高亮
 */
export function useScrollSpy(sectionIds: readonly string[], offset = 120) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.scrollY + offset
      let current = sectionIds[0] ?? ''

      sectionIds.forEach((id) => {
        const element = document.getElementById(id)
        if (element && element.offsetTop <= scrollPosition) {
          current = id
        }
      })

      // 捲到底部時，強制高亮最後一個區塊
      const reachedBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 4
      if (reachedBottom) {
        current = sectionIds[sectionIds.length - 1] ?? current
      }

      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds, offset])

  return activeId
}
