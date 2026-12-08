import { useState } from "react"

export default function Counter({ initialValue, incrementAmount }) {
  const [count, setCount] = useState(initialValue)
  return (
    <div className="counter">
      <button
        onClick={() => {
          //setCount updates count value to count + 1
          setCount(count + incrementAmount)
          // setCount((previousValue) => previousValue + 1)
        }}
      >
        +
      </button>
      {/* // use the STATE count to render */}
      <h2>{count}</h2>
      <button onClick={() => setCount(count - incrementAmount)}>-</button>
    </div>
  )
}
