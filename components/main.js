"use client";

import { useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import { users } from "@/utils/data";
import UsersList from "./users-list";

const Main = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const filterUsers = () => {
    return !debouncedQuery
      ? users
      : users.filter((user) =>
          Object.values(user).some((value) =>
            String(value)
              .toLowerCase()
              .includes(debouncedQuery.toLowerCase().trim()),
          ),
        );
  };
  const filteredUsers = filterUsers();

  return (
    <>
      <div>
        <input
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe algo..."
        />
      </div>
      <table className="users-table">
        <thead>
          <tr>
            <th scope="col">Username</th>
            <th scope="col">First Name</th>
            <th scope="col">Last Name</th>
            <th scope="col">Email</th>
          </tr>
        </thead>
        <tbody>
          <UsersList users={filteredUsers} />
        </tbody>
      </table>
    </>
  );
};

export default Main;
