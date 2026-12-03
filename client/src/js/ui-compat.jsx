import React from 'react';

export function Row({ children, ...props }) {
  return <div className="row" {...props}>{children}</div>;
}

export function Col({ children, m, ...props }) {
  return <div className={`col s${m || 12}`} {...props}>{children}</div>;
}

export function Pagination({ items = 0, maxButtons = 8, onSelect, ...props }) {
  const pages = Array.from({ length: Number(items) || 0 }, (_, index) => index + 1);
  return (
    <ul {...props}>
      {pages.slice(0, maxButtons).map(page => (
        <li key={page}>
          <button type="button" onClick={() => onSelect(page)}>{page}</button>
        </li>
      ))}
    </ul>
  );
}
