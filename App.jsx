import React from 'react'
import Headers from './headers'
import Educations from './educations'
import Profile from './profile'

function App() {

  // 🔹 Education ka data (future-proof)
  const educationData = {
    heading: "Education",
    matric: {
      title: "Matriculation",
      desc:
        "I completed my Matriculation with a science background, focusing on Physics, Chemistry, and Mathematics. This stage built my strong foundation in analytical and problem-solving skills."
    },
    intermediate: {
      title: "Intermediate",
      desc:
        "I completed my Intermediate studies in Pre-Medical/Pre-Engineering, where I gained deeper knowledge of core subjects and improved my understanding of concepts essential for higher education."
    },
    current: {
      title: "Current Studies",
      desc:
        "Currently, I am enhancing my skills in Web Development, learning HTML, CSS, and JavaScript to build modern, responsive, and user-friendly websites."
    }
  }

  return (
    <div>
      <Headers />
      <Profile />

      {/* 🔥 Props ke through data */}
      <Educations
        heading={educationData.heading}
        matric={educationData.matric}
        intermediate={educationData.intermediate}
        current={educationData.current}
      />
    </div>
  )
}

export default App
