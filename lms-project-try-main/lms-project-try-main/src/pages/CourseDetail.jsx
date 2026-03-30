import { Navigate, useParams } from 'react-router-dom'
import { useEffect, useMemo, useRef, useState } from 'react'
import VideoPlayer from '../components/VideoPlayer'
import TimedQuizGate from '../components/TimedQuizGate'
import TableOfContents from '../components/TableOfContents'
import { courses } from '../data/coursesData'
import styles from './CourseDetail.module.css'

const moduleTitles = ['Beginner Module', 'Intermediate Module', 'Advanced Module', 'Expert Module']
const defaultTimedQuiz = {
  timestampSeconds: 10,
  questions: [
    {
      id: 'q-1',
      question: 'Which statement best describes blockchain?',
      options: [
        { id: 'a', label: 'A central server controls every transaction.' },
        { id: 'b', label: 'It is a distributed ledger validated by network participants.' },
        { id: 'c', label: 'It is only used for storing video files.' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 'q-2',
      question: 'What is the main role of a hash in a blockchain block?',
      options: [
        { id: 'a', label: 'It encrypts videos for streaming.' },
        { id: 'b', label: 'It stores user passwords directly.' },
        { id: 'c', label: 'It uniquely identifies block data and helps detect tampering.' },
      ],
      correctOptionId: 'c',
    },
    {
      id: 'q-3',
      question: 'Why is consensus needed in blockchain networks?',
      options: [
        { id: 'a', label: 'To agree on one valid state of the ledger without a central authority.' },
        { id: 'b', label: 'To increase internet speed for all users.' },
        { id: 'c', label: 'To hide all transactions from participants.' },
      ],
      correctOptionId: 'a',
    },
    {
      id: 'q-4',
      question: 'A smart contract is best described as:',
      options: [
        { id: 'a', label: 'A legal PDF stored in cloud storage.' },
        { id: 'b', label: 'Code that runs automatically when predefined conditions are met.' },
        { id: 'c', label: 'A shared password among miners.' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 'q-5',
      question: 'What is a key benefit of distributed ledgers?',
      options: [
        { id: 'a', label: 'Single-point control for faster edits.' },
        { id: 'b', label: 'Higher transparency and fault tolerance across nodes.' },
        { id: 'c', label: 'Guaranteed anonymity without any trade-offs.' },
      ],
      correctOptionId: 'b',
    },
  ],
}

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
  const timedQuiz = useMemo(() => course?.timedQuiz ?? defaultTimedQuiz, [course])
  const [activeLessonIndex, setActiveLessonIndex] = useState(0)
  const [isQuizVisible, setIsQuizVisible] = useState(false)
  const [isQuizCompleted, setIsQuizCompleted] = useState(false)

  useEffect(() => {
    setIsQuizVisible(false)
    setIsQuizCompleted(false)
    setActiveLessonIndex(0)

    if (!videoRef.current) {
      return
    }

    videoRef.current.pause()
    videoRef.current.currentTime = 0
    videoRef.current.load()
  }, [course?.id])

  useEffect(() => {
    const videoElement = videoRef.current

    if (!videoElement || lessons.length === 0) {
      return undefined
    }

    const shouldShowQuizGate = () => {
      if (!timedQuiz || isQuizCompleted) {
        return false
      }

      return videoElement.currentTime >= timedQuiz.timestampSeconds
    }

    const handleTimeUpdate = () => {
      if (shouldShowQuizGate()) {
        videoElement.pause()
        setIsQuizVisible(true)
      }

      const nextIndex = getActiveLessonIndex(lessons, videoElement.currentTime)
      setActiveLessonIndex((previousIndex) =>
        previousIndex === nextIndex ? previousIndex : nextIndex,
      )
    }

    const handleSeeking = () => {
      if (shouldShowQuizGate()) {
        videoElement.pause()
        setIsQuizVisible(true)
      }
    }

    videoElement.addEventListener('timeupdate', handleTimeUpdate)
    videoElement.addEventListener('seeking', handleSeeking)

    return () => {
      videoElement.removeEventListener('timeupdate', handleTimeUpdate)
      videoElement.removeEventListener('seeking', handleSeeking)
    }
  }, [isQuizCompleted, lessons, timedQuiz])

  if (!course) {
    return <Navigate to="/courses" replace />
  }

  const handleLessonSelect = async (index, startSeconds) => {
    setActiveLessonIndex(index)

    if (!videoRef.current) {
      return
    }

    videoRef.current.currentTime = startSeconds

    if (!isQuizCompleted && startSeconds >= timedQuiz.timestampSeconds) {
      videoRef.current.pause()
      setIsQuizVisible(true)
      return
    }

    try {
      await videoRef.current.play()
    } catch {
      // Ignore autoplay restrictions if browser blocks immediate play.
    }
  }

  const handleQuizSuccess = async () => {
    setIsQuizCompleted(true)
    setIsQuizVisible(false)

    if (!videoRef.current) {
      return
    }

    if (videoRef.current.currentTime < timedQuiz.timestampSeconds) {
      videoRef.current.currentTime = timedQuiz.timestampSeconds
    }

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

        <header className={styles.titleBlock}>
          <h1 className={styles.courseTitle}>{course.title}</h1>
        </header>

        {/* VIDEO */}

        <div className={styles.videoWrapper}>
          <VideoPlayer
            ref={videoRef}
            title={course.title}
            src={course.videoUrl}
            poster={course.image}
          >
            {isQuizVisible && (
              <div className={styles.quizOverlay}>
                <TimedQuizGate quiz={timedQuiz} onSuccess={handleQuizSuccess} />
              </div>
            )}
          </VideoPlayer>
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
