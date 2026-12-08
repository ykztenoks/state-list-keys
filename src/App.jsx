import Navbar from "./components/Navbar"
import Counter from "./components/Counter"
import { useState } from "react"
import StudentCard from "./components/StudentCard"
function App() {
  // COUNT is the value, SETCOUNT is the setter function
  // that updates COUNT value

  const [students, setStudents] = useState([
    {
      name: "Milad",
      email: "milad@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Michele",
      email: "michele@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Juliana",
      email: "juliana@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Ranjan",
      email: "ranjan@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Domenica",
      email: "domenica@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Silviu",
      email: "silviu@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Marouane",
      email: "marouane@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Santosh",
      email: "santosh@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Diego",
      email: "diego@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Dixon",
      email: "dixon@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
    {
      name: "Nick",
      email: "nick@email.com",
      profilePic: "https://i.redd.it/qw3zdjwd5uha1.png",
      course: "webdev",
    },
  ])

  return (
    <>
      <Navbar />

      <Counter initialValue={0} incrementAmount={1} />
      <Counter initialValue={10} incrementAmount={10} />
      <Counter initialValue={100} incrementAmount={100} />
      <Counter initialValue={1000} incrementAmount={1000} />

      <div className="student-list">
        {students.map((student) => (
          <StudentCard
            student={student}
            setStudents={setStudents}
            key={student.name}
          />
        ))}
      </div>
    </>
  )
}

export default App
