import Link from "next/link";
import { createBlog } from "./actions";

export default function NewBlog() {
  return (
    <main>
      <h1>Create a new blog</h1>

      <form action={createBlog}>
        <div>
          <label htmlFor="title">Title:</label>
          <input id="title" name="title" type="text" required />
        </div>

        <div>
          <label htmlFor="author">Author:</label>
          <input id="author" name="author" type="text" required />
        </div>

        <div>
          <label htmlFor="url">URL:</label>
          <input id="url" name="url" type="url" required />
        </div>

        <button type="submit">Create blog</button>
      </form>

      <p>
        <Link href="/blogs">Back to blogs</Link>
      </p>
    </main>
  );
}
