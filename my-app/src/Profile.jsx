import React from 'react'

export default function Profile() {
    const detail={
        name:"james",
        EmployeeId:"WIPRO7839A2",
        Department:"Global IT Infrastructure"
    }
  return (
    <div>
        <h1>EMPLOYEE PROFILE</h1>
        <p>Name:{detail.name}</p>
        <p>Employee ID:{detail.EmployeeId}</p>
        <p>Department:{detail.Department}</p>
    </div>
  )
}
