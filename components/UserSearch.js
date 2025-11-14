"use client";

import { useState } from "react";
import useDebounce from "@/hooks/useDebounce";
import { users } from "@/utils/data";
import UsersList from "./users-list";

const UserSearch = () => {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const getFilteredUsers = () => {
    return !debouncedQuery
      ? users
      : users.filter((user) =>
          Object.values(user).some((value) =>
            String(value)
              .toLowerCase()
              .includes(debouncedQuery.trim().toLowerCase()),
          ),
        );
  };
  const filteredUsers = getFilteredUsers();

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
          <UsersList users={filteredUsers} query={debouncedQuery} />
        </tbody>
      </table>
    </>
  );
};

export default UserSearch;
