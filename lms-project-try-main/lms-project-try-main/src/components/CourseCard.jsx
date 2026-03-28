import { Link } from 'react-router-dom'
import styles from './CourseCard.module.css'

function CourseCard({ course }) {
  const fallbackImage = `https://picsum.photos/seed/${course.id}-fallback/640/360`
  const lessonCount = course.lessonCount ?? course.lessons?.length ?? 0
  const previewText = course.description.length > 132
    ? `${course.description.slice(0, 132)}...`
    : course.description

  return (
    <Link to={`/courses/${course.id}`} className={styles.cardLink}>
      <article className={styles.card}>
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
          <div className={styles.imageOverlay}>
            <span className={styles.badge}>{course.courseType}</span>
            <span className={styles.levelBadge}>{course.level}</span>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.chipRow}>
            <span>{course.domain}</span>
            <span>{course.topic}</span>
          </div>

          <h3 className={styles.title}>{course.title}</h3>
          <p className={styles.description}>{previewText}</p>

          <div className={styles.meta}>
            <span className={styles.metaItem}>
              {course.duration}
            </span>
            <span className={styles.metaDot} />
            <span className={styles.metaItem}>
              {course.language}
            </span>
            <span className={styles.metaDot} />
            <span className={styles.metaItem}>{lessonCount} lessons</span>
          </div>

          <div className={styles.cta}>
            <span className={styles.ctaText}>View Course</span>
            <span className={styles.ctaArrow}>→</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

export default CourseCard