type Props = {
  onAdd: (title: string, director: string, year: number) => void;
};

export default function MovieForm({ onAdd }: Props) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const title = data.get("title") as string;
    const director = data.get("director") as string;
    const year = Number(data.get("year"));

    if (!title || !director || !year) return;

    onAdd(title, director, year);
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="movie-form">
      <h2>Add a New Movie</h2>

      <label>
        Title
        <input name="title" type="text" placeholder="Movie title" required />
      </label>

      <label>
        Director
        <input name="director" type="text" placeholder="Director name" required />
      </label>

      <label>
        Year
        <input name="year" type="number" placeholder="Release year" required />
      </label>

      <button type="submit">Add Movie</button>
    </form>
  );
}
