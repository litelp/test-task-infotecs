import '../styles/Pagination.css';

type PaginationProps = {
  page: number;
  pagesCount: number;
  limit: number;
  onPrev: () => void;
  onNext: () => void;
  onLimit: (newLimit: number) => void;
};

export function Pagination(props: PaginationProps) {
  return (
    <div className="pagination">
      <button onClick={props.onPrev} disabled={props.page === 1}>
        ⬅
      </button>
      <span>{props.page}/</span>
      <select
        value={props.limit}
        onChange={(e) => {
          props.onLimit(Number(e.target.value));
        }}
      >
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
      </select>
      <button onClick={props.onNext} disabled={props.page === props.pagesCount}>
        ⮕
      </button>
    </div>
  );
}
