import { users } from "@/utils/data";

const Main = () => {
  return (
    <>
      <div>
        <input placeholder="Escribe algo..." />
      </div>
      <table>
        <thead>
          <tr>
            <th>Username</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map(({ email, firstName, lastName, username }) => {
            return (
              <tr key={username}>
                <td>{username}</td>
                <td>{firstName}</td>
                <td>{lastName}</td>
                <td>{email}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default Main;
