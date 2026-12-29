import { useRef, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { audioEngine } from "../lib/audio";

interface CircularDeckProps<Item> {
  id: string;
  className: string;
  label: string;
  itemName: string;
  items: readonly Item[];
  active: number;
  setActive: Dispatch<SetStateAction<number>>;
  header: ReactNode;
  children?: ReactNode;
  renderBody: (item: Item, index: number) => ReactNode;
  renderFooter: (item: Item) => ReactNode;
}

export default function CircularDeck<Item extends { id: string; title: string }>({
  id, className, label, itemName, items, active, setActive, header, children, renderBody, renderFooter,
}: CircularDeckProps<Item>) {
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  const go = (delta: number) => {
    audioEngine.playSfx("whoosh");
    setActive((prev) => (prev + delta + items.length) % items.length);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    (event.target as Element).setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerStart.current;
    if (start?.id !== event.pointerId) return;
    pointerStart.current = null;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      suppressClick.current = true;
      if (event.currentTarget.contains(document.activeElement)) {
        event.currentTarget.closest("section")?.focus({ preventScroll: true });
      }
      go(dx < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const target = event.target as HTMLElement;
    if (target.closest("dialog")) return;
    event.preventDefault();
    if (target.closest(".deck__card")) {
      event.currentTarget.focus({ preventScroll: true });
    }
    go(event.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <section id={id} className={className} aria-label={label} onKeyDown={handleKeyDown} tabIndex={-1}>
      {header}
      <div
        className="deck__stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onDragStart={(event) => event.preventDefault()}
        onLostPointerCapture={(event) => {
          if (pointerStart.current?.id === event.pointerId) pointerStart.current = null;
        }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        {items.map((item, idx) => {
          // Shortest circular distance for the 3D fanned carousel
          let offset = idx - active;
          if (offset > items.length / 2) offset -= items.length;
          if (offset < -items.length / 2) offset += items.length;
          const abs = Math.abs(offset);
          const hidden = abs > 2;

          const translateX = offset * 305;
          const translateY = abs * 22;
          const rotateZ = offset * 7;
          const rotateY = offset * -14;
          const scale = 1 - abs * 0.12;
          const opacity = hidden ? 0 : 1 - abs * 0.28;

          return (
            <article
              key={item.id}
              className="deck__card"
              aria-hidden={offset !== 0}
              onClick={() => {
                if (offset !== 0) {
                  audioEngine.playSfx("bubble-pop");
                  setActive(idx);
                }
              }}
              style={{
                transform: `translate(-50%, -50%) translate3d(${translateX}px, ${translateY}px, ${-abs * 120}px) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex: 20 - abs,
                pointerEvents: hidden ? "none" : "auto",
                filter: abs === 0 ? "none" : `blur(${abs * 0.6}px)`,
              }}
            >
              {renderBody(item, idx)}
              <div className="deck__footer" inert={offset !== 0}>
                {renderFooter(item)}
              </div>
            </article>
          );
        })}
      </div>

      <div className="deck__controls">
        <button
          type="button"
          className="deck__nav-btn"
          aria-label={`Previous ${itemName}`}
          onClick={() => go(-1)}
        >
          <ArrowLeft size={18} />
        </button>

        <div className="deck__dots" role="group" aria-label={`Select ${itemName}`}>
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={idx === active}
              aria-label={`View ${item.title}`}
              className={`deck__dot${idx === active ? " is-active" : ""}`}
              onClick={() => {
                audioEngine.playSfx("bubble-pop");
                setActive(idx);
              }}
            />
          ))}
        </div>

        <button
          type="button"
          className="deck__nav-btn"
          aria-label={`Next ${itemName}`}
          onClick={() => go(1)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <p className="sr-only" role="status">{items[active].title}</p>
      {children}
    </section>
  );
}
