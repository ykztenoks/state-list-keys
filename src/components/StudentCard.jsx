export default function StudentCard({ student, setStudents }) {
  const { name, email, course, profilePic } = student
  return (
    <div className="student-card">
      <img src={profilePic} alt="studentimage" />
      <h1>name: {name}</h1>
      <h2>email: {email}</h2>
      <p>course: {course}</p>
      <span
        className="delete-btn"
        onClick={() =>
          setStudents((prev) => prev.filter((current) => current.name !== name))
        }
      >
        🗑️
      </span>
    </div>
  )
}
