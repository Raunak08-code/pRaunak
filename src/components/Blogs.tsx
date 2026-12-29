import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, BookMarked, Calendar, X } from "lucide-react";
import { blogPosts } from "../data";
import { audioEngine } from "../lib/audio";
import { captureScrollReturn, restoreScrollReturn, type ScrollReturn } from "../lib/viewport";
import type { BlogPost } from "../types";
import CircularDeck from "./CircularDeck";

function renderInline(text: string) {
  return text.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function renderMarkdown(text: string) {
  const lines = text.split("\n");
  let inCodeBlock = false;
  let codeContent: string[] = [];

  return lines.map((line, index) => {
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        const content = codeContent.join("\n");
        codeContent = [];
        inCodeBlock = false;
        return (
          <pre className="blog-code-block" key={index}>
            <code>{content}</code>
          </pre>
        );
      }
      inCodeBlock = true;
      return null;
    }
    if (inCodeBlock) {
      codeContent.push(line);
      return null;
    }
    if (line.startsWith("# ")) return <h2 key={index}>{renderInline(line.slice(2))}</h2>;
    if (line.startsWith("## ")) return <h3 key={index}>{renderInline(line.slice(3))}</h3>;
    if (line.startsWith("### ")) return <h4 key={index}>{renderInline(line.slice(4))}</h4>;
    if (line.trim() === "---") return <hr key={index} />;
    if (line.startsWith("> ")) return <blockquote key={index}>{renderInline(line.slice(2))}</blockquote>;
    if (line.startsWith("- ")) return <p key={index}>• {renderInline(line.slice(2))}</p>;
    const numbered = line.match(/^(\d+)\.\s+(.*)$/);
    if (numbered) {
      return (
        <p key={index}>
          <strong>{numbered[1]}.</strong> {renderInline(numbered[2])}
        </p>
      );
    }
    if (!line.trim()) return null;
    return <p key={index}>{renderInline(line)}</p>;
  });
}

const sortedBlogPosts = [...blogPosts].sort((a, b) => {
  if (!a.date) return b.date ? -1 : 0;
  if (!b.date) return 1;
  return new Date(b.date).getTime() - new Date(a.date).getTime();
});

export default function Blogs() {
  const [activePost, setActivePost] = useState(0);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const detailScrollRef = useRef<HTMLDivElement>(null);
  const backButtonRef = useRef<HTMLButtonElement>(null);
  const returnPosition = useRef<ScrollReturn | null>(null);
  const reducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedPost || !dialog) return;
    if (!dialog.open) dialog.showModal();
    detailScrollRef.current?.scrollTo(0, 0);
    backButtonRef.current?.focus({ preventScroll: true });
  }, [selectedPost]);

  useEffect(() => {
    if (!selectedPost) return;
    const closeOnNavigation = () => {
      returnPosition.current = null;
      setSelectedPost(null);
    };
    window.addEventListener("hashchange", closeOnNavigation);
    return () => window.removeEventListener("hashchange", closeOnNavigation);
  }, [selectedPost]);

  return (
    <CircularDeck
      id="blogs"
      className="blogs-scene"
      label="Writing and Field Notes"
      itemName="article"
      items={sortedBlogPosts}
      active={activePost}
      setActive={setActivePost}
      header={(
        <header className="blogs-scene__head">
          <div>
            <p className="chapter-kicker">Writing &amp; Field Notes</p>
            <h2>From the blog.</h2>
          </div>
          <span>honest notes from real builds</span>
        </header>
      )}
      renderBody={(post) => (
        <div>
          <div className="rblog-card__meta">
            {post.date && (
              <>
                <Calendar size={13} aria-hidden="true" />
                <time>{post.date}</time>
                <span>·</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <h3>{post.title}</h3>
          <p className="deck__desc">{post.excerpt}</p>
        </div>
      )}
      renderFooter={(post) => (
        <button
          type="button"
          className="rblog-card__btn"
          onClick={(event) => {
            audioEngine.playSfx("whoosh");
            returnPosition.current = captureScrollReturn(event.currentTarget);
            setSelectedPost(post);
          }}
        >
          Read More <ArrowRight size={14} aria-hidden="true" />
        </button>
      )}
    >
      <dialog
        ref={dialogRef}
        className="blog-detail-overlay"
        aria-labelledby="blog-detail-title"
        onCancel={(event) => {
          event.preventDefault();
          setSelectedPost(null);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedPost(null);
        }}
      >
        <AnimatePresence
          onExitComplete={() => {
            dialogRef.current?.close();
            const position = returnPosition.current;
            if (position) {
              restoreScrollReturn(position);
              returnPosition.current = null;
            }
          }}
        >
          {selectedPost && (
            <motion.div
              ref={detailScrollRef}
              className="blog-detail-view"
              initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
              transition={reducedMotion ? { duration: 0 } : undefined}
              data-lenis-prevent
            >
              <header className="blog-detail-toolbar">
                <button
                  ref={backButtonRef}
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="blog-back-button"
                >
                  <ArrowLeft size={15} aria-hidden="true" /> Back to Blog
                </button>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.85rem", fontWeight: 600 }}>
                  <BookMarked size={15} aria-hidden="true" />
                  <span>Article</span>
                </div>
                <button
                  type="button"
                  className="blog-close-button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close article"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </header>

              <article className="blog-article">
                <div className="blog-article-meta">
                  {selectedPost.date && (
                    <>
                      <Calendar size={14} aria-hidden="true" />
                      <time>{selectedPost.date}</time>
                      <span>·</span>
                    </>
                  )}
                  <span>{selectedPost.readTime}</span>
                </div>
                <h1 id="blog-detail-title">{selectedPost.title}</h1>
                <div className="blog-article-tags">
                  {selectedPost.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="blog-article-content">
                  {renderMarkdown(selectedPost.content)}
                </div>
                <button
                  type="button"
                  className="blog-article-close"
                  onClick={() => setSelectedPost(null)}
                >
                  Close article
                </button>
              </article>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </CircularDeck>
  );
}
