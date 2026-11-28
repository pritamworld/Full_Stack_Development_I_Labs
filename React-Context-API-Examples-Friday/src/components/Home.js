import React, { useContext, useMemo, useState } from "react";
import StudentContext from "../contexts/StudentContext";
import Student from "./Student";
import UserContext from "../contexts/UserContext";
import UserChild1 from "./UserChild1";

// const user = {
//   fnm: "First Name",
//   lnm: "Last Name",

//   display: function(){
//     console.log(`${this.fnm} ${this.lnm}`)
//   }
// }

export default function Home() {
  const studentContext = useContext(StudentContext);

  const [user, setUser] = useState({
    fnm: "First Name",
    lnm: "Last Name",

    display: function () {
      console.log(`${user.fnm} ${user.lnm}`);
    },
  });

  const userContextValue = useMemo(() => ({ user, setUser }), [user]);

  return (
    <div>
      <h2>Hello Class Component</h2>
      <p>Student Id: {studentContext.sid}</p>
      <p>
        Student Name: {studentContext.sfnm} {studentContext.slnm}
      </p>
      <p>Student Result: {studentContext.marks}</p>
      <button onClick={() => studentContext.display()}>Display</button>

      <Student />

      <UserContext.Provider value={userContextValue}>
        <UserChild1 />
      </UserContext.Provider>
    </div>
  );
}
