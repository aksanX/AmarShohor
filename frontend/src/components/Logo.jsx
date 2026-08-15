import Icon from './Icon';

// variant="light" flips the wordmark white for use on dark backgrounds.
export default function Logo({ variant = 'dark' }) {
  return (
    <div className={`logo logo-${variant}`}>
      <span className="logo-mark">
        <Icon name="pin" />
      </span>
      <span className="logo-text">
        <strong>AmarShohor</strong>
        <em>আমার শহর</em>
      </span>
    </div>
  );
}
