import { useState } from "react"

function MyComponent() {

  const [name, setName] = useState('Guest');

  const [age, setAge] = useState(0)

  const updateName = () => {
    setName('Uma Chidi');
  }

  const incrementAge = () => {
    setAge(age + 1);
  }

  const [pray, setPray] = useState(0);

  const updateHoursPrayed = () => {
    setPray(pray+2);
  }

  const [isEmployed, setIsEmployed] = useState(false);

  const toggleEmployedStatus = () => {
    setIsEmployed(!isEmployed)
  }

  return (
    <div>
      <p>Name: {name}</p>
      <button onClick={updateName}>Set Name</button>

      <p>Age: {age}</p>
      <button onClick={incrementAge}>Increment Age</button>

      <p>Hours prayed: {pray}</p>
      <button onClick={updateHoursPrayed}>Show hours prayed</button>

      <p>Is Employed: {isEmployed ? 'Yes' : 'No'}</p>
      <button onClick={toggleEmployedStatus}>Check if you are Employed</button>
    </div>
  )
  
}

export default MyComponent