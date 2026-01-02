function Button() {

 const handleClick = (event) => event.target.textContent = 'Look at him! Nigga!😒';

  return(
    <>
    <button 
      onDoubleClick={(event) => handleClick(event)}>Try clicking me nigga!!😒
    </button>
  </>
);
  
}

export default Button