import { Link } from 'react-router-dom'
import styles from './CourseCard.module.css'

function CourseCard({ course }) {
  const fallbackImage = `https://picsum.photos/seed/${course.id}-fallback/640/360`

  return (
    <Link to={`/courses/${course.id}`} className={styles.cardLink}>
      <article className={styles.card}>

        {/* Image */}
        <div className={styles.imageWrap}>
          <img
            src={course.image}
            alt={course.title}
            className={styles.image}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null
              e.currentTarget.src = fallbackImage
            }}
          />
          <div className={styles.imageOverlay} />
          <span className={styles.badge}>Free</span>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <h3 className={styles.title}>{course.title}</h3>

          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {course.duration}
            </span>
            <span className={styles.metaDot} />
            <span className={styles.metaItem}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
              {course.language}
            </span>
          </div>

          <div className={styles.cta}>
            <span className={styles.ctaText}>Start Learning</span>
            <svg className={styles.ctaArrow} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </div>
        </div>

      </article>
    </Link>
  )
}

export default CourseCard