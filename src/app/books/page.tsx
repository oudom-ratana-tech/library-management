
const books = [
  {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
  },
  {
    id: 3,
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
  },
  {
    id: 4,
    title: "Refactoring",
    author: "Martin Fowler",
  },
  {
    id: 5,
    title: "Deep Work",
    author: "Cal Newport",
  },
  {
    id: 6,
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
  },
  {
    id: 7,
    title: "The 7 Habits of Highly Effective People",
    author: "Stephen R. Covey",
  },
];

export default function BooksPage() {
  return (
    <main>
      <h1>Our Books</h1>
        
      {
        books.map(({id,title,author})=>(
        <div key={id}>
            <h2>{title}</h2>
            <p>Author: {author}</p>
        </div>
        ))
      }
    </main>
  );
}