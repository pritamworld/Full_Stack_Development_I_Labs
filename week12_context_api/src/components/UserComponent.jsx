'use client'

import React, { useState, useMemo } from 'react'
import UserContext from '../contexts/UserContext'
import UserChild1 from './UserChild1'


export default function UserComponent() {
  const userObject = { 
    name: 'John Doe', 
    email: 'p@p.com',

    display: function() {
      return `${this.name} (${this.email})`
    }
  }
  const [user, setUser] = useState(userObject)
  const userContextValue = useMemo(() => ({ user, setUser }), [user, setUser])

  return (
    <>
        <h1>User Component</h1>
        <UserContext.Provider value={ userContextValue }>
          <p>{user.display()}</p>
          <UserChild1 />
        </UserContext.Provider>
    </>
  )
}
