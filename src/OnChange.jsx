import { useState } from "react"

function OnChange() {

 const [name, setName] = useState('Guest');

 const handleNameChange = (event) => {
  setName(event.target.value);
 }

 const [quantity, setQuantity] = useState(1);

 const handleQuantityChange = (event) => {
  setQuantity(event.target.value);
 }

 const [comment, setComment] = useState('');

 const handleCommentChange = (event) => {
  setComment(event.target.value);
 }

 const [payment, setPayment] = useState('Visa');

 const handlePaymentChange = () => {
  setPayment(event.target.value);
 }

 const [bibleVersion, setBibleVersion] = useState('KJV');

 function handleBibleVersion(event) {
  setBibleVersion(event.target.value)
 }

 const [shipping, setShipping] = useState('Delivery');

 const handleShippingChange = (event) => {
  setShipping(event.target.value)
 }

 const [christian, setChristian] = useState('Complete Christian');

 const handleChristianity = (event) => {
  setChristian(event.target.value)
 }
  

  return (
    <div>
      <input value={name} onChange={handleNameChange}/>
      <p>My name is: {name}</p>

      <input value={quantity} onChange={handleQuantityChange} type="number"/>
      <p>Quantiy: {quantity}</p>

    <textarea value={comment} onChange={handleCommentChange} placeholder="Enter delivery instructions"/>
    <p>Comment: {comment}</p>

    <select value={payment} onChange={handlePaymentChange}>

    <option value=''>Select an option</option>
    <option value='Visa'>Visa</option>
    <option value='Mastercard'>Mastercard</option>
    <option value='Giftcard'>Giftcard</option>
    </select>

    <p>Payment: {payment}</p>

    <select value={bibleVersion} onChange={handleBibleVersion}>
      <option value="">Kindly select a version</option>
      <option value="NIV">NIV</option>
      <option value="KJV">KJV</option>
      <option value="NLT">NLT</option>
      <option value="TLB">TLB</option>
      <option value="MSB">MSB</option>
    </select>

    <p>Version selected: {bibleVersion}</p>

    <label>
      <input type="radio" value='Pick up' checked={shipping === 'Pick up'} onChange={handleShippingChange}/>
      Pick up
    </label> <br />

    <label>
      <input type="radio" value='Delivery' checked={shipping === 'Delivery'} onChange={handleShippingChange}/>
      Delivery
    </label>
    <p>Shipping: {shipping}</p>


    <label>
      <input type="radio" value='Complete Christian' checked={christian === 'Complete Christian'} onChange={handleChristianity}/>
      Filled with the Holy Ghost
    </label> <br />

    <label>
      <input type="radio" value='Needs the Holy Ghost' checked={christian === 'Needs the Holy Ghost'} onChange={handleChristianity}/>
      Not filled with the Holy Ghost
    </label> 
    <p>Select your status: {christian}</p>
    </div>
  );

}


export default OnChange