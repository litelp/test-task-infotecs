import type { User } from '../api/getUsers';
import '../styles/UserDetails.css';

type UserDetailsProps = {
  user: User;
};

export function UserDetails(props: UserDetailsProps) {
  const fullName =
    `${props.user.lastName} ${props.user.firstName} ${props.user.maidenName}`.trim();
  return (
    <div className="user-details">
      <div className="user-details-header">
        <img src={props.user.image} alt={fullName} />
        <div>
          <h4 className="user-name">{fullName}</h4>
          <div className="user-sub">
            Age: {props.user.age} • Height: {props.user.height} • Weight:{' '}
            {props.user.weight}
          </div>
        </div>
      </div>
      <div className="user-details-grid">
        <div className="user-details-row">
          <span className="label">Phone</span>
          <span className="value">{props.user.phone}</span>
        </div>

        <div className="user-details-row">
          <span className="label">Email</span>
          <span className="value">{props.user.email}</span>
        </div>

        <div className="user-details-row">
          <span className="label">Address</span>
          <span className="value">
            {props.user.address.city}, {props.user.address.country}
          </span>
        </div>
      </div>
    </div>
  );
}
