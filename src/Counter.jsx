import { useState } from "react";

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(PrevCount => PrevCount+1)
    setCount(PrevCount => PrevCount+1)
    setCount(PrevCount => PrevCount+1)
  }

  const decrement = () => {
    setCount(PrevCount => PrevCount-1)
    setCount(PrevCount => PrevCount-1)
    setCount(PrevCount => PrevCount-1)
  }

  const reset = () => {
    setCount(0)
  }

  return(
    <div className="counter-container">
      <p className="count-display">{count}</p>
      <button onClick={decrement} className="counter-button">Decrement</button>
      <button className="counter-button" onClick={reset}>Reset</button>
      <button className="counter-button" onClick={increment}>Increment</button>
    </div>
  );

}

export default Counter