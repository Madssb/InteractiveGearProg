import bisColumns from '@data/contents/bis.json';
import milestoneMetadata from '@data/generated/milestone-metadata.json';
import '@/styles/bis-items.css';

const metadata: Record<string, { imgUrl: string; wikiUrl: string }> = milestoneMetadata;

export default function BisItems() {
  const [menu, setMenu] = useState<{ item: string; x: number; y: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function closeMenu() {
    setMenu(null);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!menu) return;
    menuRef.current?.querySelector('button')?.focus();

    function handlePointerDown(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setMenu(null);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeMenu();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menu]);

  return (
    <>
    <div className="bis-items">
      {bisColumns.map((column, columnIndex) => (
        <div className="bis-items-column" key={columnIndex}>
          {column.map((item, rowIndex) => (
            <button
              type="button"
              className="bis-items-item"
              key={`${rowIndex}-${item}`}
              title={item}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                const rect = event.currentTarget.getBoundingClientRect();
                setMenu({ item, x: rect.left + rect.width / 2 + window.scrollX, y: rect.bottom + window.scrollY });
              }}
              onContextMenu={(event) => {
                event.preventDefault();
                triggerRef.current = event.currentTarget;
                setMenu({ item, x: event.pageX, y: event.pageY });
              }}
            >
              <img src={metadata[item].imgUrl} alt={item} draggable={false} />
            </button>
          ))}
        </div>
      ))}
    </div>
    {menu && createPortal(
      <div ref={menuRef}>
        <ContextMenu
          milestone={menu.item}
          milestoneMetadata={milestoneMetadata}
          x={menu.x}
          y={menu.y}
          onClose={closeMenu}
        />
      </div>,
      document.body,
    )}
    </>
  );
}
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ContextMenu from '@/components/ContextMenu';
