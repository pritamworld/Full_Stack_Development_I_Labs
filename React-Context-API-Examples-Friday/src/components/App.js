'use client'

import StudentContext from '../contexts/StudentContext'
import Home from './Home';
import Student from './Student';

const student = {
  sid: 1,
  sfnm: "Pritesh",
  slnm: "Patel",
  marks: 5000,

  display: () => {
    console.log("I am from Employee Context State Object")
  },

  updateFirstName(name) {
    console.log('First Name Updated')
    this.sfnm = name
  }
}

//<UserContext.Provider value={{e1:employee, e2:employee}}>
function App() {
  return (
    <>
      <h1>ReactJS Context API Example</h1>
      <StudentContext.Provider value={student}>
          <Home/>
      </StudentContext.Provider>
    
    </>
  );
}

export default App;
