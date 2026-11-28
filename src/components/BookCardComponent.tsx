
type BookCardProp= {
    title :string ,
    author: string
}

export default function BookCard({title, author}:BookCardProp) {
  return (
    <article className="rounded-lg border p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-gray-600">
        Author: {author}
      </p>
    </article>
  );
}
