import filtersIcon from '../assets/filter.svg';
import '../styles/TableCaption.css';

type TableCaptionProps = {
  onOpenFilters: () => void;
};

export function TableCaption(props: TableCaptionProps) {
  return (
    <caption>
      <button
        type="button"
        className="table-filters-btn"
        onClick={props.onOpenFilters}
      >
        <span className="table-filters-text">Filters</span>
        <img src={filtersIcon} alt="filters" className="filters-icon" />
      </button>
    </caption>
  );
}
