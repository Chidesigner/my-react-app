import profilePic from './assets/chidi.jpg'

function Card() {
  return(
    <div className="card">
      <img className='card-image' src={profilePic} alt="profle picture" />
      <h2 className='card-title'>Uma Benjamin</h2>
      <p className='card-text'>I code, I study Computer Science, and I like doing nothing</p>
      <button className='button'>Click Me!</button>

    </div>
  );
}
export default Card