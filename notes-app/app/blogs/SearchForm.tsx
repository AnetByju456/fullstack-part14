"use client";

export default function SearchForm({ filter }: { filter: string }) {
  return (
    <form action="/blogs" method="get">
      <input
        type="search"
        name="filter"
        placeholder="Search by blog title..."
        defaultValue={filter}
        className="border border-gray-400 rounded px-2 py-1"
        onChange={(event) => {
          if (event.currentTarget.value === "") {
            event.currentTarget.form?.requestSubmit();
          }
        }}
      />
      <button type="submit" className="cursor-pointer">
        Search
      </button>
    </form>
  );
}
