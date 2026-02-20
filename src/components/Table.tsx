import { useEffect, useState } from 'react';
import '../styles/Table.css';
import {
  getUsers,
  type SortField,
  type SortOrder,
  type User,
} from '../api/getUsers';
import { Modal } from './Modal';
import { TableCaption } from './TableCaption';
import { TableHeader } from './TableHeader';
import { Pagination } from './Pagination';
import { FiltersForm, type Filters } from './FiltersForm';
import { UserDetails } from './UserDetails';

export function Table() {
  const [users, setUsers] = useState<User[]>([]);
  const [error, setError] = useState('');

  const [sortBy, setSortBy] = useState<SortField | null>(null);
  const [order, setOrder] = useState<SortOrder>('asc');

  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const pagesCount = Math.max(1, Math.ceil(total / limit));
  const skip = (page - 1) * limit;

  const emptyFilters: Filters = {
    firstName: '',
    lastName: '',
    maidenName: '',
    ageFrom: null,
    ageTo: null,
    gender: '',
    phone: '',
  };

  const [filtersApplied, setFiltersApplied] = useState<Filters>(emptyFilters);
  const [filtersDraft, setFiltersDraft] = useState<Filters>(emptyFilters);

  function openFilters() {
    setFiltersDraft(filtersApplied);
    setIsFiltersOpen(true);
  }

  function openUser(user: User) {
    setSelectedUser(user);
    setIsUserOpen(true);
  }

  function closeUser() {
    setIsUserOpen(false);
    setSelectedUser(null);
  }

  useEffect(() => {
    async function load() {
      try {
        setError('');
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

  const filteredUsers = users.filter((user) => {
    const fn = filtersApplied.firstName.trim().toLowerCase();
    const ln = filtersApplied.lastName.trim().toLowerCase();
    const mn = filtersApplied.maidenName.trim().toLowerCase();
    const ph = filtersApplied.phone.trim().toLowerCase();

    if (fn && !user.firstName.toLowerCase().includes(fn)) return false;
    if (ln && !user.lastName.toLowerCase().includes(ln)) return false;
    if (mn && !user.maidenName.toLowerCase().includes(mn)) return false;

    if (filtersApplied.gender && user.gender !== filtersApplied.gender)
      return false;

    if (ph && !user.phone.toLowerCase().includes(ph)) return false;

    if (filtersApplied.ageFrom !== null && user.age < filtersApplied.ageFrom)
      return false;
    if (filtersApplied.ageTo !== null && user.age > filtersApplied.ageTo)
      return false;

    return true;
  });

  return (
    <>
      <table className="table">
        <TableCaption onOpenFilters={openFilters} />
        <TableHeader sortBy={sortBy} order={order} onToggleSort={toggleSort} />

        <tbody>
          {error ? (
            <tr>
              <td>Download error</td>
            </tr>
          ) : (
            filteredUsers.map((user) => (
              <tr
                key={user.id}
                onClick={() => openUser(user)}
                className="table-row-clickable"
              >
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
      {isFiltersOpen && (
        <Modal onClose={() => setIsFiltersOpen(false)}>
          <FiltersForm
            value={filtersDraft}
            onChange={setFiltersDraft}
            onCancel={() => setIsFiltersOpen(false)}
            onReset={() => {
              setFiltersDraft(emptyFilters);
              setFiltersApplied(emptyFilters);
              setPage(1);
              setIsFiltersOpen(false);
            }}
            onApply={() => {
              const normalized = { ...filtersDraft };
              if (
                normalized.ageFrom !== null &&
                normalized.ageTo !== null &&
                normalized.ageFrom > normalized.ageTo
              ) {
                const temp = normalized.ageFrom;
                normalized.ageFrom = normalized.ageTo;
                normalized.ageTo = temp;
              }
              setFiltersApplied(normalized);
              setPage(1);
              setIsFiltersOpen(false);
            }}
          />
        </Modal>
      )}
      {isUserOpen && selectedUser && (
        <Modal onClose={closeUser}>
          <UserDetails user={selectedUser} />
        </Modal>
      )}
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
