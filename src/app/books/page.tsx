
import BookSearch from "@/components/BookSearch";

const books = [
  { title: "Clean Code", author: "Robert C. Martin" },
  { title: "Atomic Habits", author: "James Clear" },
  {
    title: "The Pragmatic Programmer",
    author: "David Thomas",
  },
  { title: "Refactoring", author: "Martin Fowler" },
];

export default function BooksPage() {
  return (
    <main className=" p-6">
      <h1 className="text-3xl font-bold">Library Books</h1>

      <BookSearch books={books} />
    </main>
  );
}
