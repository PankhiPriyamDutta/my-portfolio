import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="page home-page">
      <div className="bio-card">
        <h1>Hello!!!👋 It's me Pankhi Priyam Dutta</h1>
        <p className="bio-text">
          I am a B Tech Undergraduate student  in Computer Science & Engineering with a passion for building
          web applications. I love solving problems, learning new technologies,
          and creating meaningful digital experiences.
        </p>
        <p className="bio-text">
          Currently exploring React, Node.js, and cloud technologies. 
          Based in Assam 
        </p>
      </div>
      <div className="counter-card">
        <h2>Profile Views</h2>
        <p className="counter-number">{count}</p>
        <button className="btn-primary" onClick={() => setCount(count + 1)}>
          Click to Visit 👀
        </button>
        <button className="btn-secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  )
}
export default Home