const educationData = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Dhemaji Engineering College, affiliated to Assam Science and Technology University",
    year: "2024 – Present",
    description: "B.Tech Undergraduate Student in Computer Science and Engineering. Skills: HTML, CSS, JS, React.js, Node.js, Express.js, Java.",
  },
  {
    degree: "Higher Secondary (12th)",
    institution: "Dr RK School of Arts, Commerce and Science, Dibrugarh",
    year: "2021 – 2023",
    description: "Science stream with PCMB",
  },
  {
    degree: "Secondary School (10th)",
    institution: "Saint Francis De Sales School, Dhemaji",
    year: "2009 – 2021",
    description: "Completed with Distinction",
  },
]

function Education() {
  return (
    <div className="page education-page">
      <h1>Education</h1>
      <div className="timeline">
        {educationData.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.degree}</h3>
              <h4>{item.institution}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education