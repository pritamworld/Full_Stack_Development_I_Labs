import React from 'react';
import LoginForm from './login/LoginForm';
import LoginFormClass from './login/LoginFormClass';

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 bg-blue-500 text-white p-2 rounded-md">
        Login Form with useState() hooks
      </h1>
      <LoginForm />
      <LoginFormClass />
    </div>
  );
}
