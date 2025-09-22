import { useState, useRef, useEffect } from 'react';

export default function CustomSelect({ value, onChange, options = [], id, label }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const [listStyle, setListStyle] = useState(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    function onDoc(e) {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target)) setOpen(false);
    }
    window.addEventListener('click', onDoc);
    return () => window.removeEventListener('click', onDoc);
  }, []);

  // compute alignment before opening to avoid layout flash
  function toggleOpen() {
    const root = rootRef.current;
    const btn = buttonRef.current;
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    if (!open && root && btn) {
      const btnRect = btn.getBoundingClientRect();
      const estimateWidth = btnRect.width;
      // compute whether the dropdown (equal to button width) would overflow
      const wouldOverflow = btnRect.left + estimateWidth > vw - 6;
      if (!wouldOverflow) {
        // compute right offset relative to the root so the menu's right edge
        // lines up with the button's right edge. Let the menu width be auto (content-driven).
        const rootRect = root.getBoundingClientRect();
        const rightOffset = Math.round(rootRect.right - btnRect.right);
        setListStyle({ position: 'absolute', right: `${rightOffset}px`, left: 'auto' });
      } else {
        // fallback: pin to viewport right 6px and use fixed positioning; let width be auto
        const top = btnRect.bottom + 6;
        setListStyle({ position: 'fixed', right: '6px', top: `${top}px`, left: 'auto' });
      }
    }
    if (open) {
      // clear stored style when closing so next open starts clean
      setListStyle(null);
    }
    setOpen(s => !s);
  }

  return (
    <div className="custom-select" ref={rootRef}>
      {label && <label className="custom-select-label sr-only" htmlFor={id}>{label}</label>}
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        className="custom-select-trigger"
        onClick={toggleOpen}
        ref={buttonRef}
      >
        {options.find(o => o.value === value)?.label || 'Select'}
        <span className="caret">▾</span>
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className={`custom-select-list ${hovered !== null && hovered !== value ? 'hide-selected' : ''}`}
          ref={listRef}
          style={listStyle}
        >
          {options.map(opt => (
            <li
              role="option"
              aria-selected={opt.value === value}
              key={opt.value}
              className={`custom-select-item ${opt.value === value ? 'selected' : ''}`}
              onClick={() => { onChange?.(opt.value); setOpen(false); }}
              onMouseEnter={() => setHovered(opt.value)}
              onMouseLeave={() => setHovered(null)}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
