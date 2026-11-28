import React, { Component } from 'react'
import StudentContext from '../contexts/StudentContext'

export default class Student extends Component {
  static contexType = StudentContext
 
  constructor(props){
    super(props)
    // this.context
  }  

  render() {
    return (
      <div>
        <h1>Student</h1>
        <p>Student Id: {this.context.sid}</p>
        <p>Student Name: {this.context.sfnm} {this.context.slnm}</p>
        <p>Student Result: {this.context.marks}</p>
        
        <StudentContext.Consumer>
        {(studentCtx) => {
                return(
                    <>
                        <h2>Student Context Access as a Component</h2>
                        <p>Student Id: {studentCtx.sid}</p>
                        <p>Student Name: {studentCtx.sfnm} {studentCtx.slnm}</p>
                        <p>Student Result: {studentCtx.marks}</p>
                    </>
                )
            }
        }
        </StudentContext.Consumer>
      </div>
    )
  }
}
