import Card from "./Card"
import Student from "./Student";
import UserGreeting from "./UserGreeting";
import List from "./List";
import Button from "./button";
import ProfilePicture from "./ProfilePicture";
import MyComponent from "./MyComponent";
import Counter from "./COunter";
import OnChange from "./OnChange";
import ColorPicker from "./ColorPicker";
import MyComponent2 from "./MyComponent2";
import MyComponent3 from "./MyComponent3";
import MyComponent4 from "./MyComponent4";
import DigitalClock from "./DigitalClock";

function App() {

  const fruits = [
    {id: 1, name: 'Orange', calories: 95},
    {id: 2, name: 'Banana', calories: 100},
    {id: 3, name: 'Apple', calories: 45},
    {id: 4, name: 'Coconut', calories: 78},
    {id: 5, name: 'Grape', calories: 55}
  ];

  const Vegetables = [
    {id: 6, name: 'Utazi', calories: 16},
    {id: 7, name: 'Olugbu', calories: 34},
    {id: 8, name: 'Ugwu', calories: 44},
    {id: 9, name: 'Uziza', calories: 67},
    {id: 10, name: 'Oha', calories: 91}
  ];

  return(
    <>
      <Card />
      <Student name='Chidi' age={20} isStudent={true}/>
      <Student name='Benjamin' age={19} isStudent={false}/>
      <Student name='Uma' age={22} isStudent={true}/>
      <UserGreeting isLoggedIn={true} username="Chidi"/>


      {fruits.length > 0 && <List items={fruits} category='Fruits'/>}
      {Vegetables.length > 0 && <List items={Vegetables} category='Vegetables'/>}


      <Button />
      <ProfilePicture />


      <MyComponent />

      <Counter />

      <OnChange />

      <ColorPicker />

      <MyComponent2/>

      <MyComponent3 />

      <MyComponent4 />

      <DigitalClock/>

      <UserContext />
    </>
  );
}

export default App
