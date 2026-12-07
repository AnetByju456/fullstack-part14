"use client";

export default function SearchForm({ filter }: { filter: string }) {
  return (
    <form action="/blogs" method="get" className="flex flex-wrap gap-3">
      <input
        data-testid="filter-input"
        type="search"
        name="filter"
        placeholder="Search by blog title..."
        defaultValue={filter}
        className="min-w-0 flex-1 rounded-lg border border-gray-600 bg-gray-800 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30"
        onChange={(event) => {
          if (event.currentTarget.value === "") {
            event.currentTarget.form?.requestSubmit();
          }
        }}
      />

      <button
        data-testid="search-button"
        type="submit"
        className="rounded-lg bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
      >
        Search
      </button>
    </form>
  );
}
