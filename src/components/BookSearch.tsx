"use client";

import { useState } from "react";

type Book = {
  title: string;
  author: string;
};

type BookSearchProps = {
  books: Book[];
};

export default function BookSearch({ books }: BookSearchProps) {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <input
        type="text"
        placeholder="Search by title or author..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-lg border p-3"
      />

      <p>Found {filteredBooks.length} books</p>

      <div className="grid gap-3">
        {filteredBooks.map((book, index) => (
          <article
            key={index}
            className="rounded-lg border p-4"
          >
            <h2 className="font-bold">{book.title}</h2>
            <p className="text-gray-500">{book.author}</p>
          </article>
        ))}

        {filteredBooks.length === 0 && <p>No books found.</p>}
      </div>
    </div>
  );
}
