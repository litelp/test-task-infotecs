import type { SortField, SortOrder } from '../api/getUsers';
import '../styles/TableHeader.css';

type TableHeaderProps = {
  sortBy: SortField | null;
  order: SortOrder;
  onToggleSort: (field: SortField) => void;
};

export function TableHeader(props: TableHeaderProps) {
  function sortIcon(field: SortField): string {
    if (props.sortBy !== field) return '↕';
    return props.order === 'asc' ? '↑' : '↓';
  }
  return (
    <thead>
      <tr className="table-row">
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('firstName')}
        >
          First name {sortIcon('firstName')}
        </th>
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('lastName')}
        >
          Last name {sortIcon('lastName')}
        </th>
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('maidenName')}
        >
          Maiden name {sortIcon('maidenName')}
        </th>
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('age')}
        >
          Age {sortIcon('age')}
        </th>
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('gender')}
        >
          Gender {sortIcon('gender')}
        </th>
        <th
          className="cell-heading sort-btn"
          onClick={() => props.onToggleSort('phone')}
        >
          Phone {sortIcon('phone')}
        </th>
        <th className="cell-heading">Email</th>
        <th className="cell-heading">Country</th>
        <th className="cell-heading">City</th>
      </tr>
    </thead>
  );
}
