const UsersList = ({ users }) =>
  users.map(({ email, firstName, lastName, username }) => (
    <tr key={username}>
      <td>{username}</td>
      <td>{firstName}</td>
      <td>{lastName}</td>
      <td>{email}</td>
    </tr>
  ));

export default UsersList;
