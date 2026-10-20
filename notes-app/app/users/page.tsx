import Link from "next/link";
import { Suspense } from "react";
import { getUsers } from "../services/users";

async function UsersList() {
  const users = await getUsers();

  return (
    <>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <Link href={`/users/${user.username}`}>{user.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Users() {
  return (
    <main>
      <h1>Users</h1>

      <Suspense fallback={<p>Loading users...</p>}>
        <UsersList />
      </Suspense>
    </main>
  );
}
