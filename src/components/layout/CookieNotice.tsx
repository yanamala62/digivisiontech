import React from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setCookieStatus } from '../../store/slices/navigationSlice';
import './CookieNotice.css';

export const CookieNotice: React.FC = () => {
  const dispatch = useAppDispatch();
  const cookieStatus = useAppSelector((s) => s.navigation.cookieStatus);

  if (cookieStatus !== 'pending') return null;

  return (
    <div className="mx-cookie-bar" role="dialog" aria-label="Cookie Notice" data-testid="cookie-notice">
      <div className="mx-container mx-cookie-inner">
        <p>
          This website uses cookies to store info on your device. Cookies help our website work normally and show us how we can improve the user experience. By continuing to browse the site you are agreeing to our{' '}
          <Link to="/privacy-policy/" className="mx-teal-link">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mx-cookie-actions">
          <button
            type="button"
            className="mx-btn-primary mx-cookie-btn"
            onClick={() => dispatch(setCookieStatus('accepted'))}
            data-testid="cookie-allow-btn"
          >
            Allow Cookies
          </button>
          <button
            type="button"
            className="mx-btn-outline mx-cookie-btn"
            onClick={() => dispatch(setCookieStatus('declined'))}
            data-testid="cookie-decline-btn"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
};
