import CurvedArrowDemo from './CurvedArrowDemo'
import ArrowExample from './ArrowExample'
import './App.css'

function App() {
  return (
    <main className="demo-page">
      <section className="demo-section">
        <h1>New Curved Arrow Demo</h1>
        <CurvedArrowDemo />
      </section>

      <section className="demo-section original-demo">
        <h1>Original Arrow Prototype</h1>
        <ArrowExample />
      </section>
    </main>
  )
}

export default App
