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

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);

  const pagesCount = Math.max(1, Math.ceil(total / limit));
  const skip = (page - 1) * limit;

  useEffect(() => {
    async function load() {
      try {
        const data =
          sortBy === null
            ? await getUsers(limit, skip)
            : await getUsers(limit, skip, sortBy, order);
        setUsers(data.users);
        setTotal(data.total);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Unknown error';
        setError(message);
      }
    }
    load();
  }, [limit, skip, sortBy, order]);

  function toggleSort(field: SortField) {
    setPage(1);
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

  function prevPage() {
    setPage((page) => Math.max(1, page - 1));
  }

  function nextPage() {
    setPage((page) => Math.min(pagesCount, page + 1));
  }

  return (
    <>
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
      <div className="pagination">
        <button onClick={prevPage} disabled={page === 1}>
          ⬅
        </button>
        <span>{page}/</span>
        <select
          value={limit}
          onChange={(e) => {
            setPage(1);
            setLimit(Number(e.target.value));
          }}
        >
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="30">30</option>
        </select>
        <button onClick={nextPage} disabled={page === pagesCount}>
          ⮕
        </button>
      </div>
    </>
  );
}
