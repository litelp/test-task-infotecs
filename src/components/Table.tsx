import { useEffect, useState } from 'react';
import '../styles/Table.css';
import { getUsers, type User } from '../api/getUsers';

export function Table() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getUsers();
        setUsers(data.users);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unknown error';
        setError(message);
      }
    }
    load();
  }, []);

  return (
    <table className="table">
      <caption>Users</caption>
      <thead>
        <tr className="table-row">
          <th className="cell-heading">First name</th>
          <th className="cell-heading">Last name</th>
          <th className="cell-heading">Maiden name</th>
          <th className="cell-heading">Age</th>
          <th className="cell-heading">Gender</th>
          <th className="cell-heading">Phone</th>
          <th className="cell-heading">Email</th>
          <th className="cell-heading">Country</th>
          <th className="cell-heading">City</th>
        </tr>
      </thead>

      <tbody>
        {error ? (
          <tr>
            <td>Download error</td>
          </tr>
        ) : (
          users.map((user) => (
            <tr key={user.id}>
              <td className="cell">{user.firstName}</td>
              <td className="cell">{user.lastName}</td>
              <td className="cell">{user.maidenName}</td>
              <td className="cell">{user.age}</td>
              <td className="cell">{user.gender}</td>
              <td className="cell">{user.phone}</td>
              <td className="cell">{user.email}</td>
              <td className="cell">{user.address.country}</td>
              <td className="cell">{user.address.city}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
