import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { closeSearch, setSearchQuery } from '../../store/slices/navigationSlice';
import './Modals.css';

export const SearchModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { searchOpen, searchQuery } = useAppSelector((s) => s.navigation);
  const { solutions, products, industries, caseStudies } = useAppSelector((s) => s.catalog);

  if (!searchOpen) return null;

  const q = searchQuery.trim().toLowerCase();
  const entries = [
    ...products.map((p) => ({ type: 'Product', title: p.title, subtitle: p.subtitle, path: p.path })),
    ...solutions.map((s) => ({ type: 'Solution', title: s.title, subtitle: s.subtitle, path: s.path })),
    ...industries.filter((i) => i.clickable).map((i) => ({ type: 'Industry', title: i.title, subtitle: i.summary, path: i.path })),
    ...caseStudies.map((c) => ({ type: 'Case Study', title: c.title, subtitle: c.industry, path: c.path })),
  ];

  const filtered = q
    ? entries.filter((e) => e.title.toLowerCase().includes(q) || e.subtitle.toLowerCase().includes(q)).slice(0, 12)
    : entries.slice(0, 8);

  const go = (path: string) => {
    dispatch(closeSearch());
    navigate(path);
  };

  return (
    <div className="mx-modal-backdrop" role="dialog" aria-modal="true" aria-label="Search Digivision Technologies" data-testid="search-modal">
      <div className="mx-modal-card mx-search-card">
        <div className="mx-modal-header">
          <h3>Search Digivision Technologies Products &amp; Solutions</h3>
          <button type="button" className="mx-modal-close" aria-label="Close search" onClick={() => dispatch(closeSearch())}>
            <X size={20} />
          </button>
        </div>
        <div className="mx-search-input-wrap">
          <Search size={18} color="#00a0ab" />
          <input
            type="search"
            autoFocus
            placeholder="Search COSEC ARGO FACE, Access Control, SATATYA VMS, ETERNITY..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            data-testid="search-modal-input"
          />
        </div>
        <div className="mx-search-results">
          {filtered.length === 0 ? (
            <p className="mx-search-empty">No matching products, solutions, or case studies found.</p>
          ) : (
            filtered.map((item) => (
              <button key={`${item.type}-${item.path}`} type="button" className="mx-search-item" onClick={() => go(item.path)}>
                <div>
                  <span className="mx-search-badge">{item.type}</span>
                  <strong>{item.title}</strong>
                  <p>{item.subtitle}</p>
                </div>
                <ArrowRight size={16} color="#00a0ab" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
