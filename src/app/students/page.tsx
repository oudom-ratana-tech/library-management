const students = [{
    id: 1,
    name: "Sokha Chan",
    age: 20,
    major: "Information Technology",
  },
  {
    id: 2,
    name: "Dara Kem",
    age: 19,
    major: "Computer Science",
  },
  {
    id: 3,
    name: "Bopha Lim",
    age: 21,
    major: "Software Engineering",
  },
  {
    id: 4,
    name: "Vicheka Phan",
    age: 20,
    major: "Cybersecurity",
  },
  {
    id: 5,
    name: "Rithy Meas",
    age: 22,
    major: "Data Science",
  },]

export default function StudentPage(){
    return <div>
        <h1>Students Info</h1>
        {
            students.map(({id,name,age,major})=>(
                <div key={id}>
                    <h2>Name: {name}</h2>
                    <p>Age: {age}</p>
                    <p>Major: {major}</p>
                </div>
            ))
        }
    </div>
}