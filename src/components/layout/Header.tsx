import React, { useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, Menu, Search, X } from 'lucide-react';
import { HEADER_NAV_ITEMS } from '../../data/navigationData';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  closeMobileMenu,
  openSearch,
  setActiveDropdown,
  setMobileExpandedId,
  toggleMobileMenu,
} from '../../store/slices/navigationSlice';
import { setMegaMenuCategoryTab } from '../../store/slices/homeSlice';
import { MatrixLogoSvg } from '../common/MatrixIllustrations';
import './Header.css';

export const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { activeDropdown, mobileMenuOpen, mobileExpandedId } = useAppSelector((s) => s.navigation);

  const isMenuActive = (id: string) => {
    const p = location.pathname;
    if (id === 'solution') return p.startsWith('/solution') || p.startsWith('/video-surveillance') || p.startsWith('/access-control') || p.startsWith('/time-attendance') || p.startsWith('/telecom') || p.startsWith('/wifi-networking');
    if (id === 'products') return p.startsWith('/product');
    if (id === 'industries') return p.startsWith('/industry');
    if (id === 'partners') return p.startsWith('/partner');
    if (id === 'support') return p.startsWith('/support');
    if (id === 'resources') return p.startsWith('/resources') || p.startsWith('/case-studies') || p.startsWith('/blogs') || p.startsWith('/certificates');
    if (id === 'about') return p.startsWith('/about-us');
    return false;
  };
  const megaMenuCategoryTab = useAppSelector((s) => s.home.megaMenuCategoryTab);
  const hoverOpenedAtRef = useRef<Record<string, number>>({});

  const handleMouseEnter = (id: string) => {
    if (activeDropdown !== id) {
      hoverOpenedAtRef.current[id] = Date.now();
      dispatch(setActiveDropdown(id));
    }
  };

  const handleTriggerClick = (id: string, isOpen: boolean) => {
    const hoverAge = Date.now() - (hoverOpenedAtRef.current[id] || 0);
    if (isOpen && hoverAge < 400) {
      return;
    }
    dispatch(setActiveDropdown(isOpen ? null : id));
  };

  const handleLinkClick = (path: string) => {
    dispatch(setActiveDropdown(null));
    dispatch(closeMobileMenu());
    navigate(path);
  };

  return (
    <header
      className="mx-header"
      onMouseLeave={() => dispatch(setActiveDropdown(null))}
      data-testid="site-header"
    >
      <div className="mx-container mx-header-inner">
        <Link
          to="/"
          className="mx-logo-link"
          onClick={() => {
            dispatch(setActiveDropdown(null));
            dispatch(closeMobileMenu());
          }}
        >
          <MatrixLogoSvg />
        </Link>

        <nav className="mx-nav" aria-label="Main menu">
          <ul className="mx-nav-list">
            {HEADER_NAV_ITEMS.map((item) => {
              const isOpen = activeDropdown === item.id;
              const hasPanel = Boolean(item.categories || item.links);

              if (item.action === 'quick-inquiry') {
                return (
                  <li key={item.id} className="mx-nav-item">
                    <button
                      type="button"
                      className="mx-nav-quick-btn"
                      onClick={() => handleLinkClick('/contact-us/')}
                      data-testid="nav-quick-inquiry"
                    >
                      {item.label}
                    </button>
                  </li>
                );
              }

              if (item.path && !hasPanel) {
                return (
                  <li key={item.id} className="mx-nav-item">
                    <NavLink
                      to={item.path}
                      className={({ isActive }) => `mx-nav-link ${isActive ? 'is-active' : ''}`}
                      onClick={() => dispatch(setActiveDropdown(null))}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              return (
                <li
                  key={item.id}
                  className={`mx-nav-item ${isOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => handleMouseEnter(item.id)}
                >
                  <button
                    type="button"
                    className={`mx-nav-link mx-nav-trigger ${isMenuActive(item.id) ? 'is-active' : ''}`}
                    aria-expanded={isOpen}
                    onClick={() => handleTriggerClick(item.id, isOpen)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={14} />
                  </button>

                  {isOpen && item.categories && (
                    <div className="mx-mega-menu" role="region" aria-label={`${item.label} submenu`}>
                      <div className="mx-mega-sidebar">
                        {item.categories.map((cat) => {
                          const activeCat = megaMenuCategoryTab[item.id] === cat.key;
                          return (
                            <button
                              key={cat.key}
                              type="button"
                              className={`mx-mega-cat-btn ${activeCat ? 'is-active' : ''}`}
                              onMouseEnter={() =>
                                dispatch(setMegaMenuCategoryTab({ menuId: item.id, categoryKey: cat.key }))
                              }
                              onClick={() =>
                                dispatch(setMegaMenuCategoryTab({ menuId: item.id, categoryKey: cat.key }))
                              }
                            >
                              <span>{cat.label}</span>
                              <ChevronRight size={14} />
                            </button>
                          );
                        })}
                      </div>
                      <div className="mx-mega-links-grid">
                        {(
                          item.categories.find((c) => c.key === megaMenuCategoryTab[item.id]) ||
                          item.categories[0]
                        ).links.map((sub) => (
                          <button
                            key={`${sub.path}-${sub.label}`}
                            type="button"
                            className="mx-mega-link"
                            onClick={() => handleLinkClick(sub.path)}
                          >
                            {sub.icon ? (
                              <img src={sub.icon} alt="" width={28} height={28} className="mx-nav-item-icon" />
                            ) : (
                              <ChevronRight size={13} className="mx-mega-link-icon" />
                            )}
                            <span>{sub.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {isOpen && item.links && (
                    <div className={`mx-simple-dropdown ${item.links.length > 6 ? 'is-wide' : ''}`}>
                      {item.links.map((sub) => (
                        <button
                          key={`${sub.path}-${sub.label}`}
                          type="button"
                          className="mx-dropdown-link"
                          onClick={() => handleLinkClick(sub.path)}
                        >
                          {sub.icon && (
                            <img src={sub.icon} alt="" width={24} height={24} className="mx-nav-item-icon" />
                          )}
                          <span>{sub.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}

            <li className="mx-nav-item">
              <button
                type="button"
                className="mx-search-icon-btn"
                aria-label="Open site search"
                onClick={() => dispatch(openSearch())}
                data-testid="nav-search-btn"
              >
                <Search size={18} />
              </button>
            </li>
          </ul>
        </nav>

        <div className="mx-mobile-actions">
          <button
            type="button"
            className="mx-search-icon-btn"
            aria-label="Open site search"
            onClick={() => dispatch(openSearch())}
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            className="mx-mobile-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => dispatch(toggleMobileMenu())}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mx-mobile-drawer" data-testid="mobile-drawer">
          {HEADER_NAV_ITEMS.map((item) => {
            if (item.action === 'quick-inquiry') {
              return (
                <button
                  key={item.id}
                  type="button"
                  className="mx-mobile-quick-btn"
                  onClick={() => handleLinkClick('/contact-us/')}
                >
                  {item.label}
                </button>
              );
            }
            if (item.path) {
              return (
                <button
                  key={item.id}
                  type="button"
                  className="mx-mobile-row"
                  onClick={() => handleLinkClick(item.path!)}
                >
                  {item.label}
                </button>
              );
            }
            const expanded = mobileExpandedId === item.id;
            const flatLinks = item.categories
              ? item.categories.flatMap((c) => c.links)
              : item.links || [];
            return (
              <div key={item.id} className="mx-mobile-group">
                <button
                  type="button"
                  className="mx-mobile-row"
                  onClick={() => dispatch(setMobileExpandedId(item.id))}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={16} className={expanded ? 'rotate-180' : ''} />
                </button>
                {expanded && (
                  <div className="mx-mobile-sublist">
                    {flatLinks.map((sub) => (
                      <button
                        key={`${sub.path}-${sub.label}`}
                        type="button"
                        className="mx-mobile-sublink"
                        onClick={() => handleLinkClick(sub.path)}
                      >
                        {sub.icon && (
                          <img src={sub.icon} alt="" width={22} height={22} className="mx-nav-item-icon" />
                        )}
                        <span>{sub.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
};
