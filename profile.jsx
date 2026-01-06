import React from 'react'
import profilepic from './assets/profile.jpg'

function profile() {
  return (
    <div>


<section class="hero-section">
  <div class="hero-content">
    <div class="profile-image">
      <img src={profilepic} alt="Profile Picture" />
    </div>
    <h1 class="hero-name">SM Hassan Khalid</h1>
    <p class="hero-title">Frontend Developer & Creative Designer</p>
  
  </div>
</section>



    </div>
  )
}

export default profile