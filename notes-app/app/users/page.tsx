import Link from "next/link";
import { getUsers } from "../services/users";

export default async function Users() {
  const users = await getUsers();

  return (
    <main>
      <h1>Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <Link href={`/users/${user.id}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
