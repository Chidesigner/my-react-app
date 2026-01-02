import { useEffect, useState } from "react"

function DigitalClock() {

  const [time, setTIme] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTIme(new Date());
    }, 1000);

    return() => {
      clearInterval(intervalId);
    }
  }, []);

  function formatIime() {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const meridian = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12 || 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)} ${meridian}`;
  }

  function padZero (number) {
    return (number < 10 ? '0' : '') + number;
  }
  

  return(
    <div>
      <div>
        <span>{formatIime()}</span>
      </div>
    </div>
  );

}

export default DigitalClock