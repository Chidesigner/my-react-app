function ProfilePicture() {

  const imageUrl = './src/assets/chidi.jpg'

  const handleClick = (event) => event.target.style.display = 'none'

  return(
    <img onClick={(event) => handleClick (event)} src={imageUrl} />
  );
}

export default ProfilePicture