import { useEffect, useState } from 'react';
import '../styles/Table.css';
import {
  getUsers,
  type SortField,
  type SortOrder,
  type User,
} from '../api/getUsers';

export function Table() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');

  const [sortBy, setSortBy] = useState<SortField | null>(null);
  const [order, setOrder] = useState<SortOrder>('asc');

  useEffect(() => {
    async function load() {
      try {
        const data =
          sortBy === null ? await getUsers() : await getUsers(sortBy, order);
        setUsers(data.users);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unknown error';
        setError(message);
      }
    }
    load();
  }, [sortBy, order]);

  function toggleSort(field: SortField) {
    if (sortBy === null) {
      setSortBy(field);
      setOrder('asc');
      return;
    }
    if (sortBy !== field) {
      setSortBy(field);
      setOrder('asc');
      return;
    }
    if (order === 'asc') {
      setOrder('desc');
      return;
    }
    setSortBy(null);
  }

  function sortIcon(field: SortField): string {
    if (sortBy !== field) return '↕';
    return order === 'asc' ? '↑' : '↓';
  }

  return (
    <table className="table">
      <caption>Users</caption>
      <thead>
        <tr className="table-row">
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('firstName')}
          >
            First name {sortIcon('firstName')}
          </th>
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('lastName')}
          >
            Last name {sortIcon('lastName')}
          </th>
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('maidenName')}
          >
            Maiden name {sortIcon('maidenName')}
          </th>
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('age')}
          >
            Age {sortIcon('age')}
          </th>
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('gender')}
          >
            Gender {sortIcon('gender')}
          </th>
          <th
            className="cell-heading sort-btn"
            onClick={() => toggleSort('phone')}
          >
            Phone {sortIcon('phone')}
          </th>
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
