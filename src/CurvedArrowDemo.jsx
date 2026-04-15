import { useCallback, useEffect, useRef, useState } from 'react'
import { MathJax, MathJaxContext } from 'better-react-mathjax'

function findVisibleTarget(wrapper, id) {
  const candidates = wrapper.querySelectorAll(`[id="${id}"]`)

  return Array.from(candidates).find((element) => {
    const rect = element.getBoundingClientRect()
    const style = window.getComputedStyle(element)
    const isAssistiveMath = element.closest('.MJX_Assistive_MathML')

    return (
      rect.width > 0 &&
      rect.height > 0 &&
      style.display !== 'none' &&
      style.visibility !== 'hidden' &&
      !isAssistiveMath
    )
  })
}

function CurvedArrowDemo() {
  const startingEquation = String.raw`\[
    \sqrt{a^2 - \cssId{arrow-from}{x}}
    =
    \sqrt{a^2 - (\cssId{arrow-to}{a\sin\theta})^2}
  \]`

  const wrapperRef = useRef(null)
  const [equation, setEquation] = useState(startingEquation)
  const [arrowPath, setArrowPath] = useState('')

  const mathJaxConfig = {
    tex2jax: {
      inlineMath: [
        ['$', '$'],
        ['\\(', '\\)'],
      ],
      displayMath: [
        ['$$', '$$'],
        ['\\[', '\\]'],
      ],
    },
    messageStyle: 'none',
  }

  const updateArrow = useCallback(() => {
    const wrapper = wrapperRef.current

    if (!wrapper) {
      return
    }

    const from = findVisibleTarget(wrapper, 'arrow-from')
    const to = findVisibleTarget(wrapper, 'arrow-to')

    if (!from || !to || !wrapper) {
      return
    }

    const fromRect = from.getBoundingClientRect()
    const toRect = to.getBoundingClientRect()
    const wrapperRect = wrapper.getBoundingClientRect()

    const arrowGap = 20
    const arrowHeight = 52

    const startX = fromRect.left + fromRect.width / 2 - wrapperRect.left
    const startY = fromRect.top - wrapperRect.top - arrowGap
    const endX = toRect.left + toRect.width / 2 - wrapperRect.left
    const endY = toRect.top - wrapperRect.top - arrowGap
    const controlX = (startX + endX) / 2
    const controlY = Math.min(startY, endY) - arrowHeight

    setArrowPath(`M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`)
  }, [])

  useEffect(() => {
    const wrapper = wrapperRef.current

    if (!wrapper) {
      return undefined
    }

    setArrowPath('')

    const observer = new MutationObserver(() => {
      window.requestAnimationFrame(updateArrow)
    })

    observer.observe(wrapper, {
      childList: true,
      subtree: true,
      attributes: true,
    })

    const timer = window.setTimeout(updateArrow, 300)
    window.addEventListener('resize', updateArrow)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      window.removeEventListener('resize', updateArrow)
    }
  }, [equation, updateArrow])

  return (
    <main className="curved-arrow-demo">
      <h1>Arrow Demo</h1>

      <div className="equation-wrap" ref={wrapperRef}>
        <MathJaxContext config={mathJaxConfig} version={2}>
          <MathJax dynamic={true} hideUntilTypeset="first">
            {equation}
          </MathJax>
        </MathJaxContext>

        <svg className="equation-arrow-layer" aria-hidden="true">
          <defs>
            <marker
              id="equation-arrowhead"
              markerWidth="9"
              markerHeight="9"
              refX="8"
              refY="4.5"
              orient="auto"
            >
              <path d="M 0 0 L 9 4.5 L 0 9 z" />
            </marker>
          </defs>

          {arrowPath && (
            <path
              className="equation-arrow"
              d={arrowPath}
              markerEnd="url(#equation-arrowhead)"
            />
          )}
        </svg>
      </div>

      <label className="latex-editor">
        <span>LaTeX source</span>
        <textarea
          value={equation}
          spellCheck="false"
          onChange={(event) => setEquation(event.target.value)}
        />
      </label>
    </main>
  )
}

export default CurvedArrowDemo
