import type { ChangeEvent } from 'react';
import '../styles/FiltersForm.css';

export type GenderFilter = '' | 'male' | 'female';

export type Filters = {
  firstName: string;
  lastName: string;
  maidenName: string;
  ageFrom: number | null;
  ageTo: number | null;
  gender: GenderFilter;
  phone: string;
};

type FilterFormProps = {
  value: Filters;
  onChange: (next: Filters) => void;
  onApply: () => void;
  onReset: () => void;
  onCancel: () => void;
};

const AGE_MIN = 0;
const AGE_MAX = 120;

export function FiltersForm(props: FilterFormProps) {
  function setField<K extends keyof Filters>(key: K, nextValue: Filters[K]) {
    props.onChange({ ...props.value, [key]: nextValue });
  }

  function onText(key: 'firstName' | 'lastName' | 'maidenName' | 'phone') {
    return (event: ChangeEvent<HTMLInputElement>) => {
      setField(key, event.target.value);
    };
  }

  function onGenderChange(event: ChangeEvent<HTMLSelectElement>) {
    const v = event.target.value;
    if (v === '' || v === 'male' || v === 'female') {
      setField('gender', v);
    } else {
      setField('gender', '');
    }
  }

  function onAgeFromChange(event: ChangeEvent<HTMLInputElement>) {
    const n = Number(event.target.value);
    setField('ageFrom', Number.isFinite(n) ? n : null);
  }

  function onAgeToChange(event: ChangeEvent<HTMLInputElement>) {
    const n = Number(event.target.value);
    setField('ageTo', Number.isFinite(n) ? n : null);
  }

  const ageFromView = props.value.ageFrom ?? AGE_MIN;
  const ageToView = props.value.ageTo ?? AGE_MAX;

  return (
    <form
      className="filters-form"
      onSubmit={(e) => {
        e.preventDefault();
        props.onApply();
      }}
    >
      <div className="filters-grid">
        <label className="filters-field">
          <span className="filters-label">First name</span>
          <input
            className="filters-input"
            value={props.value.firstName}
            onChange={onText('firstName')}
            placeholder="John"
          />
        </label>

        <label className="filters-field">
          <span className="filters-label">Last name</span>
          <input
            className="filters-input"
            value={props.value.lastName}
            onChange={onText('lastName')}
            placeholder="Smith"
          />
        </label>

        <label className="filters-field">
          <span className="filters-label">Maiden name</span>
          <input
            className="filters-input"
            value={props.value.maidenName}
            onChange={onText('maidenName')}
            placeholder="Johnson"
          />
        </label>

        <label className="filters-field">
          <span className="filters-label">Phone</span>
          <input
            className="filters-input"
            value={props.value.phone}
            onChange={onText('phone')}
            placeholder="+1 555"
          />
        </label>

        <label className="filters-field">
          <span className="filters-label">Gender</span>
          <select
            className="filters-select"
            value={props.value.gender}
            onChange={onGenderChange}
          >
            <option value="">Any</option>
            <option value="male">male</option>
            <option value="female">female</option>
          </select>
        </label>

        <div className="filters-field">
          <span className="filters-label">Age range</span>

          <div className="filters-age">
            <div className="filters-age-row">
              <span className="filters-age-text">From: {ageFromView}</span>
              <input
                type="range"
                min={AGE_MIN}
                max={AGE_MAX}
                value={ageFromView}
                onChange={onAgeFromChange}
              />
            </div>

            <div className="filters-age-row">
              <span className="filters-age-text">To: {ageToView}</span>
              <input
                type="range"
                min={AGE_MIN}
                max={AGE_MAX}
                value={ageToView}
                onChange={onAgeToChange}
              />
            </div>

            <button
              type="button"
              className="filters-clear-age"
              onClick={() => {
                setField('ageFrom', null);
                setField('ageTo', null);
              }}
            >
              Clear age
            </button>
          </div>
        </div>
      </div>

      <div className="filters-actions">
        <button type="button" onClick={props.onReset}>
          Reset
        </button>

        <div className="filters-actions-right">
          <button type="button" onClick={props.onCancel}>
            Cancel
          </button>
          <button type="submit">Apply</button>
        </div>
      </div>
    </form>
  );
}
