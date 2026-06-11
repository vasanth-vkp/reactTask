import React from 'react'

export default function Project() {
    const pro=["Advanced Threat Protection(Wipro Securitoe Operations","Legacy MainFrame Optimization(Financial Services Client)","AI/ML for Predictive Maintenance(Industrial Client)","Data Privacy Compile Audict"]

  return (
    <div>
        <h2>Current Projects</h2>
        <ul>
            {pro.map((p,index)=>(
                <li key={index}>{p}</li>))}
        </ul>
    </div>
  )
}
