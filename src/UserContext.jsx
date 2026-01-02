import { createContext, useState } from "react";
import UserContextC from './UserContextC'

function UserContext() {

  

  const [user, setUser] = useState('Chidi');

  return(
    <div>
      <h1>`Hello ${user}`</h1>
      <UserContext.Provider value={user}>
        <UserContextC user = {user}/>
      </UserContext.Provider>
    </div>
  );

}

export const UseContext = createContext();
export default UserContext;