import { useState, useEffect, useRef } from 'react'
import { MathJaxContext, MathJax } from 'better-react-mathjax'
import parse from 'html-react-parser'
import * as d3 from 'd3'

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

function ArrowExample() {
  const [text, setText] = useState(
    '\\(\\cssId{arrow_1a}{t}est \\\\[200pt] tes\\cssId{arrow_1b}{t} \\)'
  )
  const [, setIsRendered] = useState(false)

  const svgRef = useRef(null)
  const wrapperRef = useRef(null)

  const MJconfig = {
    'fast-preview': {
      disabled: false,
    },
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
    TeX: {
      Macros: {
        Segment: ['{\\overline{#1}}', 1],
        Set: ['\\(\\left\\{ #1 \\right\\}\\)', 1],
        Tuple: ['\\({\\left(#1\\right)}\\)', 1],
        Ang: '\\angle',
        '(': '',
        ')': '',
        Ta: ['{<span> #1 </span>}', 1],
      },
    },
    messageStyle: 'none',
    renderMode: 'post',
  }
  const setTextCustom = (customtext) => {
    const customtextmodified = customtext

    setText(parse(customtextmodified))
  }

  useEffect(() => {
    const drawLine = () => {
      const wrapper = wrapperRef.current

      if (!wrapper || !svgRef.current) {
        return
      }

      const targetElement = findVisibleTarget(wrapper, 'arrow_1a')
      const targetElement2 = findVisibleTarget(wrapper, 'arrow_1b')
      const svg = d3.select(svgRef.current)

      svg.selectAll('line').remove()

      if (!targetElement || !targetElement2) {
        return
      }

      const rect1 = targetElement.getBoundingClientRect()
      const rect2 = targetElement2.getBoundingClientRect()
      const svgRect = svgRef.current.getBoundingClientRect()

      const x1 = rect1.x + rect1.width / 2 - svgRect.x
      const y1 = rect1.y + rect1.height - svgRect.y
      const x2 = rect2.x + rect2.width / 2 - svgRect.x
      const y2 = rect2.y - svgRect.y

      svg
        .append('line')
        .attr('x1', x1)
        .attr('y1', y1)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr('stroke', 'blue')
        .attr('stroke-width', 2)
    }

    const observer = new MutationObserver(() => {
      window.requestAnimationFrame(drawLine)
    })

    const timer = window.setTimeout(drawLine, 300)

    observer.observe(wrapperRef.current, { childList: true, subtree: true })
    window.addEventListener('resize', drawLine)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      window.removeEventListener('resize', drawLine)
    }
  }, [text])

  const RenderExample = ({ id, ...props }) => {
    return (
      <div id={id}>
        {' '}
        <MathJaxContext config={MJconfig} version={2}>
          <MathJax
            dynamic='true'
            id='mj-1'
            onInitTypeset={() => setIsRendered(true)}
            hideUntilTypeset='first'
          >
            {props.text}
          </MathJax>
        </MathJaxContext>
      </div>
    )
  }

  return (
    <>
      <div className='original-arrow-wrap' ref={wrapperRef}>
        <h2>Basic MathJax example with Latex</h2>
        <textarea
          id='input-text'
          placeholder='input latex w/ custom delimeters'
          defaultValue='\(\cssId{arrow_1a}{t}est \\[200pt] tes\cssId{arrow_1b}{t} \)'
          onChange={(e) => {
            console.log('e.value', e.target.value)
            setTextCustom(e.target.value)
          }}
        />

        <RenderExample id={'start'} text={text} />
        <br />
        <br />
        <br />
        <br />
        <div id='arrow_1c'>c</div>
        <br />
        <br />
        <br />
        <br />
        <div id='arrow_1d'>d</div>
        <svg
          ref={svgRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        ></svg>
      </div>
    </>
  )
}
export default ArrowExample

// \(\cssId{arrow_1a}{test} \\ \cssId{arrow_1b}{test} \)
// \(\class{arrow_1a}{test} \\ \class{arrow_1b}{test} \)
// \(\class{arrow_1a}{test} \\[200pt] \class{arrow_1b}{test} \)
