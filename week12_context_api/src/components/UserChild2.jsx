'use client';
import React from 'react';
import UserContext from '../contexts/UserContext';
import UserChild3 from './UserChild3';

export default function UserChild2() {
  return (
    <div>
        <h3>User Child 2</h3>
        <UserContext.Consumer>
            {
                ({ user, setUser }) => {
                    return <p>{user.display()}</p>
                }
            }
        </UserContext.Consumer>
        <UserChild3 />
    </div>
  )
}
