'use client';
import React from 'react';
import UserContext from '../contexts/UserContext';
import UserChild2 from './UserChild2';

export default function UserChild1() {
  return (
    <div>
        <h3>User Child 1</h3>
        <UserContext.Consumer>
            {
                ({ user, setUser }) => {
                    return <p>{user.display()}</p>
                }
            }
        </UserContext.Consumer>
        <UserChild2 />
    </div>
  )
}
