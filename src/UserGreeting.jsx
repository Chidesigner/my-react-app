import PropTypes from "prop-types"

function UserGreeting(props) {

  const welcomeMessage = <h2 className="welcome-message">Welcome {props.username}</h2>

  const unknownUser = <h2 className="unknown-user">Who are you dawg??</h2>

  return(
    props.isLoggedIn ? welcomeMessage : unknownUser)
}

UserGreeting.propTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string
}

UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: 'Guest'
}

export default UserGreeting