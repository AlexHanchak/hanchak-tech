import { useMemo, useState, type MouseEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { Language } from "../../components/layout/Header/Header";
import { BLOG_FILTER_TAGS, BLOG_POSTS } from "./blogPosts";
import styles from "./Blog.module.css";

interface BlogProps {
  lang: Language;
}

const UI_TEXT = {
  de: {
    badge: "Notizen & Erfahrungsberichte",
    title: "Blog",
    subtitle:
      "Kurze Einblicke in mein Lernen, Projekte, 42 Heilbronn, Java und Dinge, die mich unterwegs beschäftigen.",
    allTags: "Alle Themen",
    readPost: "Beitrag lesen",
    viewGithub: "Auf GitHub ansehen",
    backToBlog: "Zurück zum Blog",
    backToHome: "Zur Startseite",
    notFoundTitle: "Beitrag nicht gefunden",
    notFoundText: "Dieser Artikel existiert leider nicht oder wurde verschoben.",
  },
  en: {
    badge: "Notes & Reflections",
    title: "Blog",
    subtitle:
      "Short notes on learning, projects, 42 Heilbronn, Java, and topics I explore along the way.",
    allTags: "All topics",
    readPost: "Read post",
    viewGithub: "View on GitHub",
    backToBlog: "Back to blog",
    backToHome: "Back to home",
    notFoundTitle: "Post not found",
    notFoundText: "This article does not exist or may have been moved.",
  },
} as const;

const GROUPED_TAG_ALIASES: Record<string, string[]> = {
  "React & TypeScript": ["React", "TypeScript", "React & TypeScript"],
  "Backend & SQL": ["SQL", "NoSQL", "Backend", "Spring Boot", "Backend & SQL"],
  "Linux & Shell": ["Linux", "Shell", "Linux & Shell"],
  "Cloud & DevOps": ["Google Cloud", "ML Pipeline", "Makefile", "Cloud & DevOps"],
  "Security & Networks": ["Networking", "Security", "Security & Networks"],
};

function matchesFilterTag(postTags: string[], selectedTag: string): boolean {
  if (selectedTag === "ALL") return true;
  const aliases = GROUPED_TAG_ALIASES[selectedTag] ?? [selectedTag];
  return postTags.some((tag) => aliases.includes(tag));
}

export const Blog = ({ lang }: BlogProps) => {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const ui = UI_TEXT[lang];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => matchesFilterTag(post.tags, selectedTag));
  }, [selectedTag]);

  const handleCardClick = (event: MouseEvent<HTMLElement>, postSlug: string) => {
    // Игнорируем клики по ссылкам, кнопкам и тегам, чтобы не дублировать навигацию
    const target = event.target as HTMLElement | null;
    if (target?.closest("a, button, .tag")) {
      return;
    }

    // Не открываем статью, если пользователь выделил текст мышкой
    const selection = window.getSelection();
    if (selection && selection.toString().trim().length > 0) {
      return;
    }

    // Поддержка открытия в новой вкладке при зажатом Ctrl / Cmd / Shift
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      window.open(`/blog/${postSlug}`, "_blank", "noopener,noreferrer");
      return;
    }

    navigate(`/blog/${postSlug}`);
  };

  if (slug) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);

    if (!post) {
      return (
        <div className={styles.blog}>
          <div className={styles.articleCard}>
            <h1 className={styles.articleTitle}>{ui.notFoundTitle}</h1>
            <p className={styles.subtitle}>{ui.notFoundText}</p>
            <div className={styles.articleActions}>
              <Link to="/blog" className={styles.primaryBtn}>
                ← {ui.backToBlog}
              </Link>
            </div>
          </div>
        </div>
      );
    }

    const localized = post[lang];

    return (
      <div className={styles.blog}>
        <div className={styles.topBar}>
          <Link to="/blog" className={styles.backLink}>
            ← {ui.backToBlog}
          </Link>
        </div>

        <article className={styles.article}>
          <header className={styles.articleHeader}>
            <div className={styles.metaRow}>
              <span className={styles.date}>{post.date}</span>
              <span>·</span>
              <span>{localized.readTime}</span>
            </div>
            <h1 className={styles.articleTitle}>{localized.title}</h1>
            <ul className={styles.tagList}>
              {post.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          <div className={styles.articleBody}>
            {localized.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {post.githubUrl && (
            <div className={styles.articleActions}>
              <a
                href={post.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                {ui.viewGithub} →
              </a>
            </div>
          )}
        </article>
      </div>
    );
  }

  return (
    <div className={styles.blog}>
      <section className={styles.hero} aria-labelledby="blog-title">
        <p className={styles.badge}>{ui.badge}</p>
        <h1 id="blog-title" className={styles.title}>
          {ui.title}
        </h1>
        <p className={styles.subtitle}>{ui.subtitle}</p>

        <div className={styles.filterBar} role="group" aria-label="Filter by topic">
          <button
            type="button"
            onClick={() => setSelectedTag("ALL")}
            className={`${styles.filterBtn} ${
              selectedTag === "ALL" ? styles.filterBtnActive : ""
            }`}
          >
            {ui.allTags}
          </button>
          {BLOG_FILTER_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`${styles.filterBtn} ${
                selectedTag === tag ? styles.filterBtnActive : ""
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.postList} aria-label="Blog posts">
        {filteredPosts.map((post) => {
          const localized = post[lang];
          return (
            <article
              key={post.slug}
              className={styles.postItem}
              onClick={(e) => handleCardClick(e, post.slug)}
            >
              <div className={styles.postMeta}>
                <span className={styles.date}>{post.date}</span>
                <span>·</span>
                <span>{localized.readTime}</span>
              </div>

              <h2 className={styles.postTitle}>
                <Link to={`/blog/${post.slug}`} className={styles.postTitleLink}>
                  {localized.title}
                </Link>
              </h2>

              <p className={styles.postExcerpt}>{localized.excerpt}</p>

              <div className={styles.postFooter}>
                <ul className={styles.tagList}>
                  {post.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <Link to={`/blog/${post.slug}`} className={styles.readMore}>
                  {ui.readPost} →
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      <div className={styles.bottomNav}>
        <Link to="/" className={styles.backLink}>
          ← {ui.backToHome}
        </Link>
      </div>
    </div>
  );
};