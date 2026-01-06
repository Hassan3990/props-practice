import React from 'react'

function Educations({ heading,matric,intermediate,current }) {
  return (
    <div className="box">

      <div className="education">

        <h1>{heading}</h1>

        {/* Matric */}
        <div className="edu-box">
          <h2>{matric.title}</h2>
          <p>
           {matric.desc}
          </p>
        </div>

        {/* Intermediate */}
        <div className="edu-box">
          <h2>{intermediate.title}</h2>
          <p>
           {intermediate.desc}
          </p>
        </div>

        {/* Current */}
        <div className="edu-box">
          <h2>{current.title}</h2>
          <p>
          {current.desc}
          </p>
        </div>

      </div>

    </div>
  )
}

export default Educations
