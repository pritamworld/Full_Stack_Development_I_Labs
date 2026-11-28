'use client';
import React, { Component } from 'react'

export default class LoginFormClass extends Component {
  constructor(props) {
    // Call the parent constructor with props
    super(props);

    this.INITIAL_VALUES = {
      username: "",
      password: "",
      city: "",
    };

    // Initialize the state with the initial values
    this.state = this.INITIAL_VALUES;

    this.cityOptions = [
        { value: "", label: "[--Select a city---]" },
        { value: "NYC", label: "New York" },
        { value: "LA", label: "Los Angeles" },
        { value: "CHI", label: "Chicago" },
        { value: "HOU", label: "Houston" },
        { value: "PHX", label: "Phoenix" },
        { value: "PHI", label: "Philadelphia" },
        { value: "SA", label: "San Antonio" },
        { value: "SD", label: "San Diego" },
        { value: "DAL", label: "Dallas" },
        { value: "SJC", label: "San Jose" },
      ];
  }


  onChangeValue = (e) => {
    this.setState((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  onSubmitForm = (e) => {
    e.preventDefault();
    console.log(this.state);
  };

  onResetForm = (e) => {
    e.preventDefault();
    this.setState(this.INITIAL_VALUES);
  };

  render() {
    return (
      <div>
        <h2 className="text-xl font-bold mb-4">Login Form Class</h2>
        <form onSubmit={this.onSubmitForm} onReset={this.onResetForm}>
          <label htmlFor="username" className="block mb-2">
            Username:
          </label>
          <input
            type="text"
            id="username"
            name="username"
            value={this.state.username}
            onChange={this.onChangeValue}
            placeholder="Enter your username"
            className="border border-gray-300 rounded-md p-2"
          />
          <br />
          <label htmlFor="password" className="block mb-2">
            Password:
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={this.state.password}
            onChange={this.onChangeValue}
            placeholder="Enter your password"
            className="border border-gray-300 rounded-md p-2"
          />
          <br />
          <label htmlFor="city" className="block mb-2">
            City:
          </label>
          <select
            id="city"
            name="city"
            value={this.state.city}
            onChange={this.onChangeValue}
            className="border border-gray-300 rounded-md p-2">
            {this.cityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <br />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            onClick={this.onSubmitForm}>
            Submit
          </button>
          <button
            type="reset"
            className="ml-2 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            onClick={this.onResetForm}>
            Reset
          </button>
        </form>
        <div className="mt-4">
          <h3 className="text-lg font-bold mb-2">Form Data:</h3>
          <p>Username: {this.state.username}</p>
          <p>Password: {this.state.password}</p>
          <p>City: {this.state.city}</p>
        </div>
      </div>
    );
  }
}