import { useEffect, useRef } from 'react'

export function useTilt<T extends HTMLElement>(intensity = 12) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const handleMove = (event: MouseEvent) => {
      const rect = node.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      node.style.transform = `perspective(900px) rotateX(${-y * intensity}deg) rotateY(${x * intensity}deg) translateY(-6px)`
    }

    const handleLeave = () => {
      node.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)'
    }

    node.addEventListener('mousemove', handleMove)
    node.addEventListener('mouseleave', handleLeave)
    node.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
    return () => {
      node.removeEventListener('mousemove', handleMove)
      node.removeEventListener('mouseleave', handleLeave)
    }
  }, [intensity])

  return ref
}
