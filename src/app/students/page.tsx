import StudentCard from "@/components/StudentCardComponent";


const students = [
  {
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
  },
];

export default function StudentsPage() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="mb-6 text-3xl font-bold">
        Students Information
      </h1>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            name={student.name}
            age={student.age}
            major={student.major}
          />
        ))}
      </section>
    </main>
  );
}
