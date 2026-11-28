
type StudentCardProps = {
  name: string;
  age: number;
  major: string;
};

export default function StudentCard({
  name,
  age,
  major,
}: StudentCardProps) {
  return (
    <article className="rounded-lg border p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{name}</h2>

      <p className="mt-2 text-gray-600">
        Age: {age}
      </p>

      <p className="text-gray-600">
        Major: {major}
      </p>
    </article>
  );
}
