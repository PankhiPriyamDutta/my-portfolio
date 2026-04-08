import { useState, useEffect } from 'react'

const mySkills = [
  "React",
  "JavaScript",
  "Express.js",
  "HTML & CSS",
  "Python",
  "Java",
  "Node.js",
  "Git & GitHub",
  "Professional Communication",
  "Software Engineering",
  "C and C++"
]

function Skills() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => { setUsers(data); setLoading(false) })
  }, [])

  return (
    <div className="page skills-page">
      <h1>Skills</h1>
      <div className="skills-grid">
        {mySkills.map((skill, i) => (
          <div className="skill-badge" key={i}>{skill}</div>
        ))}
      </div>
      <h2>Community Users</h2>
      {loading ? <p>Loading...</p> : (
        <div className="users-grid">
          {users.map(user => (
            <div className="user-card" key={user.id}>
              <div className="user-avatar">{user.name[0]}</div>
              <div>
                <strong>{user.name}</strong>
                <p>{user.email}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Skills