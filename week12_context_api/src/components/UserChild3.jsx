'use client';
import React from 'react';
import UserContext from '../contexts/UserContext';

export default function UserChild3() {
  return (
    <div>
        <h3>User Child 3</h3>
        <UserContext.Consumer>
            {
                ({ user, setUser }) => {
                    return (
                    <div>
                        <label htmlFor="name">Name:</label>
                        <input 
                            type="text"
                            id="name"
                            value={user.name}
                            onChange={(e) => setUser({ ...user, name: e.target.value })}
                        />
                        <br />
                        <label htmlFor="email">Email:</label>
                        <input 
                            type="email"
                            id="email"
                            value={user.email}
                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                        />
                        <button onClick={() => setUser({ ...user, name: 'Pritesh Patel', email: 'ppatel@example.com' })}>
                            Set User to Pritesh Patel
                        </button>
                    </div>
                    )
                }
            }
        </UserContext.Consumer>
    </div>
  )
}
