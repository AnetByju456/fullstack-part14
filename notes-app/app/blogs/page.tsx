const blogs = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Michael Chan",
    url: "https://react.dev/",
    likes: 12,
  },
  {
    id: 2,
    title: "Understanding Next.js",
    author: "Lee Robinson",
    url: "https://nextjs.org/",
    likes: 8,
  },
  {
    id: 3,
    title: "Learning Full Stack Development",
    author: "John Doe",
    url: "https://fullstackopen.com/",
    likes: 20,
  },
];

export default function Blogs() {
  return (
    <main>
      <h1>Blogs</h1>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            <h2>{blog.title}</h2>
            <p>Author: {blog.author}</p>
            <p>
              URL: <a href={blog.url}>{blog.url}</a>
            </p>
            <p>Likes: {blog.likes}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
