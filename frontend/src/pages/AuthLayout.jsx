import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import './Auth.css';

// Shared chrome for Login and Signup: branded top bar + centred card.
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth">
      <div className="auth-topbar">
        <Link to="/">
          <Logo />
        </Link>
        <Link to="/" className="auth-back">
          <Icon name="back" />
          Back to home
        </Link>
      </div>

      <main className="auth-main">
        <div className="auth-card">
          <div className="auth-head">
            <span className="badge">
              <span className="badge-dot" />
              Civic Improvement Platform
            </span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>

          {children}

          <p className="auth-alt">{footer}</p>
        </div>
      </main>
    </div>
  );
}
