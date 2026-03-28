import { Navigate, useParams } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import VideoPlayer from '../components/VideoPlayer'
import TableOfContents from '../components/TableOfContents'
import { courses } from '../data/coursesData'
import styles from './CourseDetail.module.css'

const moduleTitles = ['Beginner Module', 'Intermediate Module', 'Advanced Module', 'Expert Module']

function getActiveLessonIndex(lessons, currentTime) {
  if (!lessons.length) {
    return 0
  }

  let activeIndex = 0

  for (let index = 0; index < lessons.length; index += 1) {
    if (currentTime >= lessons[index].startSeconds) {
      activeIndex = index
    }
  }

  return activeIndex
}

function buildModuleSections(lessons) {
  if (!lessons.length) {
    return moduleTitles.map((title) => ({ title, lessons: [] }))
  }

  const indexedLessons = lessons.map((lesson, index) => ({ ...lesson, index }))
  const chunkSize = Math.max(1, Math.ceil(indexedLessons.length / moduleTitles.length))

  return moduleTitles.map((title, index) => ({
    id: title.toLowerCase().replace(/\s+/g, '-'),
    title,
    lessons: indexedLessons.slice(index * chunkSize, (index + 1) * chunkSize),
  }))
}

function CourseDetail() {
  const { id } = useParams()
  const videoRef = useRef(null)
  const numericId = Number(id)
  const course = useMemo(() => courses.find((item) => item.id === numericId), [numericId])
  const lessons = useMemo(() => course?.lessons ?? [], [course])
  const moduleSections = useMemo(() => buildModuleSections(lessons), [lessons])
  const [activeLessonIndex, setActiveLessonIndex] = useState(0)

  useEffect(() => {
    const videoElement = videoRef.current

    if (!videoElement || lessons.length === 0) {
      return undefined
    }

    const handleTimeUpdate = () => {
      const nextIndex = getActiveLessonIndex(lessons, videoElement.currentTime)
      setActiveLessonIndex((previousIndex) =>
        previousIndex === nextIndex ? previousIndex : nextIndex,
      )
    }

    videoElement.addEventListener('timeupdate', handleTimeUpdate)

    return () => {
      videoElement.removeEventListener('timeupdate', handleTimeUpdate)
    }
  }, [lessons])

  if (!course) {
    return <Navigate to="/courses" replace />
  }

  const handleLessonSelect = async (index, startSeconds) => {
    setActiveLessonIndex(index)

    if (!videoRef.current) {
      return
    }

    videoRef.current.currentTime = startSeconds

    try {
      await videoRef.current.play()
    } catch {
      // Ignore autoplay restrictions if browser blocks immediate play.
    }
  }

  return (
  <section className={styles.page}>

    <div className={styles.mainContainer}>

      {/* LEFT SIDE */}

      <div className={styles.leftColumn}>

        {/* VIDEO */}

        <div className={styles.videoWrapper}>
          <VideoPlayer
            ref={videoRef}
            title={course.title}
            src={course.videoUrl}
            poster={course.image}
          />
        </div>


        {/* TABS */}

        <nav className={styles.tabRow}>

          <button className={styles.tabButton}>
            Activity
          </button>

          <button
            className={`${styles.tabButton} ${styles.activeTab}`}
          >
            Summary
          </button>

          <button className={styles.tabButton}>
            Notes
          </button>

          <button className={styles.tabButton}>
            Discussion
          </button>

        </nav>


        {/* SUMMARY */}

        <article className={styles.overviewPanel}>

          <h3>Key takeaways from this chapter</h3>

          <p>{course.description}</p>

        </article>

      </div>


      {/* RIGHT SIDE */}

      <div className={styles.tocPanel}>

        <TableOfContents
          lessons={lessons}
          modules={moduleSections}
          activeLessonIndex={activeLessonIndex}
          onLessonSelect={handleLessonSelect}
        />

      </div>

    </div>

  </section>
)
}

export default CourseDetail
