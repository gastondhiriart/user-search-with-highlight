const highlightMatch = ({ text, query }) => {
  if (!query) return text;

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);

  if (index === -1) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);

  return (
    <>
      {before}
      <mark>{match}</mark>
      {after}
    </>
  );
};

const UsersList = ({ users, query }) => {
  const fields = Object.keys(users[0] || {});

  return users.map((user) => (
    <tr key={user.username}>
      {fields.map((field) => (
        <td key={field}>{highlightMatch({ text: user[field], query })}</td>
      ))}
    </tr>
  ));
};

export default UsersList;
