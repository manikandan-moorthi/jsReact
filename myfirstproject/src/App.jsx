import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Projectclass from "./classcomponent/projectclass";
import Greeting from "./Greeting";
import { useEffect, useState } from "react";



function App() {
  // let age = 22;
  // let name = "mani";
  const[name, setName] = useState("Unknown");
  const[age, setAge] = useState("default");
  const[count, setCount] = useState(0);
  

  useEffect(() => {
    setTimeout(() => {
      setCount((count) => count +1);
    }, 1000);
  });
  return (
    <div>
      <h1>Hello everyone welcome to react</h1>
      {/* <Home />
      <About />
      <Contact />
      <Projectclass /> */}

      <h2>My name is {name}, Age is {age}</h2>
      {/* <h3>Count: {count}</h3> */}
      
      <button onClick={() => setName("Manikandan")} >Click to set name</button> <br /><br />
      <button onClick={() => setAge(22)}>Click to set Age</button><br /><br />
      <button onClick={() => setCount(count+1)}>Count</button> 
      <h2>The time is start now {count}</h2>
    </div>
  );
}

export default App;