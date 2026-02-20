import { useEffect, useState } from 'react';
import '../styles/Table.css';
import {
  getUsers,
  type SortField,
  type SortOrder,
  type User,
} from '../api/getUsers';
import { FiltersModal } from './FiltersModal';
import { TableCaption } from './TableCaption';
import { TableHeader } from './TableHeader';
import { Pagination } from './Pagination';

export function Table() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');

  const [sortBy, setSortBy] = useState<SortField | null>(null);
  const [order, setOrder] = useState<SortOrder>('asc');

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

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

  function prevPage() {
    setPage((page) => Math.max(1, page - 1));
  }

  function nextPage() {
    setPage((page) => Math.min(pagesCount, page + 1));
  }

  return (
    <>
      <table className="table">
        <TableCaption onOpenFilters={() => setIsFiltersOpen(true)} />
        <TableHeader sortBy={sortBy} order={order} onToggleSort={toggleSort} />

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
        {isFiltersOpen && (
          <FiltersModal onClose={() => setIsFiltersOpen(false)}>
            <div>filters</div>
          </FiltersModal>
        )}
      </table>
      <Pagination
        page={page}
        pagesCount={pagesCount}
        limit={limit}
        onPrev={prevPage}
        onNext={nextPage}
        onLimit={(newLimit) => {
          setPage(1);
          setLimit(newLimit);
        }}
      />
    </>
  );
}
