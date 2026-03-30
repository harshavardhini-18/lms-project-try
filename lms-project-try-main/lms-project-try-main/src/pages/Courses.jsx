import { useMemo, useState } from 'react'
import CourseCard from '../components/CourseCard'
import { courses } from '../data/coursesData'
import styles from './Courses.module.css'

const courseMetaById = {
  1: { domain: 'Data Science', topic: 'SST-NSET', courseType: 'Free', level: 'Intermediate' },
  2: { domain: 'Software Engineering', topic: 'NodeJS', courseType: 'Free', level: 'Advanced' },
  3: { domain: 'Software Engineering', topic: 'Beginner', courseType: 'Free', level: 'Beginner' },
  4: { domain: 'Data Science', topic: 'React', courseType: 'Paid', level: 'Intermediate' },
  5: { domain: 'Software Engineering', topic: 'React', courseType: 'Free', level: 'Beginner' },
  6: { domain: 'Software Engineering', topic: 'NodeJS', courseType: 'Paid', level: 'Intermediate' },
  7: { domain: 'Software Engineering', topic: 'SST-NSET', courseType: 'Paid', level: 'Advanced' },
  8: { domain: 'Data Science', topic: 'Data Analytics', courseType: 'Free', level: 'Advanced' },
}

function Courses() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDomain, setSelectedDomain] = useState('All')
  const [selectedLevel, setSelectedLevel] = useState('All')
  const [selectedDuration, setSelectedDuration] = useState('All')
  const [selectedLanguage, setSelectedLanguage] = useState('All')

  const enrichedCourses = useMemo(
    () =>
      courses.map((course) => {
        const meta = courseMetaById[course.id] ?? {
          domain: 'Software Engineering',
          topic: 'Beginner',
          courseType: 'Free',
          level: 'Beginner',
        }

        return {
          ...course,
          ...meta,
          lessonCount: course.lessons?.length ?? 0,
        }
      }),
    [],
  )

  const filterOptions = useMemo(() => {
    const getUniqueValues = (field) =>
      [...new Set(enrichedCourses.map((course) => course[field]))].sort((a, b) =>
        a.localeCompare(b),
      )

    return {
      domains: getUniqueValues('domain'),
      levels: getUniqueValues('level'),
      durations: getUniqueValues('duration'),
      languages: getUniqueValues('language'),
    }
  }, [enrichedCourses])

  const filteredCourses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    return enrichedCourses.filter((course) => {
      const matchesSearch =
        query.length === 0 ||
        [course.title, course.description, course.domain, course.topic, course.level]
          .join(' ')
          .toLowerCase()
          .includes(query)

      const matchesDomain = selectedDomain === 'All' || selectedDomain === course.domain
      const matchesLevel = selectedLevel === 'All' || selectedLevel === course.level
      const matchesDuration = selectedDuration === 'All' || selectedDuration === course.duration
      const matchesLanguage = selectedLanguage === 'All' || selectedLanguage === course.language

      return matchesSearch && matchesDomain && matchesLevel && matchesDuration && matchesLanguage
    })
  }, [enrichedCourses, searchTerm, selectedDomain, selectedLevel, selectedDuration, selectedLanguage])

  const clearFilters = () => {
    setSelectedDomain('All')
    setSelectedLevel('All')
    setSelectedDuration('All')
    setSelectedLanguage('All')
    setSearchTerm('')
  }

  const activeFilterCount =
    Number(selectedDomain !== 'All') +
    Number(selectedLevel !== 'All') +
    Number(selectedDuration !== 'All') +
    Number(selectedLanguage !== 'All')

  return (
    <section className={styles.page}>
      <header className={styles.headerBlock}>
        <h1 className={styles.pageTitle}>Available Courses</h1>
        <p className={styles.breadcrumb}>Home <span>/</span> Available Courses</p>
      </header>

      <div className={styles.filterToolbar}>
        <label className={styles.searchWrap}>
          <span className={styles.searchIcon} aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search courses..."
            className={styles.searchInput}
          />
        </label>

        <label className={styles.selectWrap}>
          <span>Category:</span>
          <select
            className={styles.selectInput}
            value={selectedDomain}
            onChange={(event) => setSelectedDomain(event.target.value)}
          >
            <option value="All">All</option>
            {filterOptions.domains.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectWrap}>
          <span>Level:</span>
          <select
            className={styles.selectInput}
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
          >
            <option value="All">All</option>
            {filterOptions.levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectWrap}>
          <span>Duration:</span>
          <select
            className={styles.selectInput}
            value={selectedDuration}
            onChange={(event) => setSelectedDuration(event.target.value)}
          >
            <option value="All">All</option>
            {filterOptions.durations.map((duration) => (
              <option key={duration} value={duration}>
                {duration}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.selectWrap}>
          <span>Language:</span>
          <select
            className={styles.selectInput}
            value={selectedLanguage}
            onChange={(event) => setSelectedLanguage(event.target.value)}
          >
            <option value="All">All</option>
            {filterOptions.languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={clearFilters}
          className={styles.clearButton}
        >
          Clear All
        </button>
      </div>

      <div className={styles.resultsBar}>
        <p>
          Showing <strong>{filteredCourses.length}</strong> courses
        </p>
        <span>{activeFilterCount} active filters</span>
      </div>

      <div className={styles.sectionHeader}>
        <h2>Recommended Courses</h2>
      </div>

      {filteredCourses.length === 0 ? (
        <div className={styles.emptyState}>
          <h3>No courses match your search</h3>
          <p>Try removing some filters or searching with broader keywords.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

    </section>
  )
}

export default Courses