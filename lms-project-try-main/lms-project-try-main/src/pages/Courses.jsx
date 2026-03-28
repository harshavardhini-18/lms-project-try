import { useMemo, useState } from 'react'
import CourseCard from '../components/CourseCard'
import { courses } from '../data/coursesData'
import styles from './Courses.module.css'
import FeaturedProgram from '../components/FeaturedProgram'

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

function toggleValue(values, target) {
  if (values.includes(target)) {
    return values.filter((item) => item !== target)
  }

  return [...values, target]
}

function Courses() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDomains, setSelectedDomains] = useState([])
  const [selectedTopics, setSelectedTopics] = useState([])
  const [selectedCourseTypes, setSelectedCourseTypes] = useState([])
  const [selectedLevels, setSelectedLevels] = useState([])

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
      topics: getUniqueValues('topic'),
      courseTypes: getUniqueValues('courseType'),
      levels: getUniqueValues('level'),
    }
  }, [enrichedCourses])

  const optionCounts = useMemo(() => {
    const countByField = (field) =>
      enrichedCourses.reduce((accumulator, course) => {
        const key = course[field]
        accumulator[key] = (accumulator[key] ?? 0) + 1
        return accumulator
      }, {})

    return {
      domain: countByField('domain'),
      topic: countByField('topic'),
      courseType: countByField('courseType'),
      level: countByField('level'),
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

      const matchesDomain =
        selectedDomains.length === 0 || selectedDomains.includes(course.domain)
      const matchesTopic = selectedTopics.length === 0 || selectedTopics.includes(course.topic)
      const matchesCourseType =
        selectedCourseTypes.length === 0 || selectedCourseTypes.includes(course.courseType)
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level)

      return matchesSearch && matchesDomain && matchesTopic && matchesCourseType && matchesLevel
    })
  }, [
    enrichedCourses,
    searchTerm,
    selectedDomains,
    selectedTopics,
    selectedCourseTypes,
    selectedLevels,
  ])

  const clearFilters = () => {
    setSelectedDomains([])
    setSelectedTopics([])
    setSelectedCourseTypes([])
    setSelectedLevels([])
    setSearchTerm('')
  }

  const activeFilterCount =
    selectedDomains.length +
    selectedTopics.length +
    selectedCourseTypes.length +
    selectedLevels.length

  return (
    <section className={styles.page}>
      <div className={styles.heroRow}>
        <div className={styles.headlineBlock}>
          <p className={styles.eyebrow}>Course Listing</p>
          <h1 className={styles.heading}>Discover your next learning path</h1>
          <p className={styles.subHeading}>
            Search, filter and explore curated courses with practical lessons and modern topics.
          </p>
        </div>

        <label className={styles.searchWrap}>
          <span className={styles.searchLabel}>Search Courses</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by title, topic or keywords"
            className={styles.searchInput}
          />
        </label>
      </div>

      <div className={styles.layout}>
        <aside className={styles.filterPanel}>
          <div className={styles.filterHeader}>
            <h2>Filters</h2>
            <button
              type="button"
              onClick={clearFilters}
              className={styles.clearButton}
            >
              Clear All
            </button>
          </div>

          <div className={styles.filterGroup}>
            <h3>Domain</h3>
            {filterOptions.domains.map((domain) => (
              <label key={domain} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={selectedDomains.includes(domain)}
                  onChange={() => setSelectedDomains((previous) => toggleValue(previous, domain))}
                />
                <span>{domain}</span>
                <small>{optionCounts.domain[domain]}</small>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3>Topic</h3>
            {filterOptions.topics.map((topic) => (
              <label key={topic} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={selectedTopics.includes(topic)}
                  onChange={() => setSelectedTopics((previous) => toggleValue(previous, topic))}
                />
                <span>{topic}</span>
                <small>{optionCounts.topic[topic]}</small>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3>Course Type</h3>
            {filterOptions.courseTypes.map((courseType) => (
              <label key={courseType} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={selectedCourseTypes.includes(courseType)}
                  onChange={() =>
                    setSelectedCourseTypes((previous) => toggleValue(previous, courseType))
                  }
                />
                <span>{courseType}</span>
                <small>{optionCounts.courseType[courseType]}</small>
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3>Course Level</h3>
            {filterOptions.levels.map((level) => (
              <label key={level} className={styles.filterOption}>
                <input
                  type="checkbox"
                  checked={selectedLevels.includes(level)}
                  onChange={() => setSelectedLevels((previous) => toggleValue(previous, level))}
                />
                <span>{level}</span>
                <small>{optionCounts.level[level]}</small>
              </label>
            ))}
          </div>
        </aside>

        <div className={styles.contentArea}>
          <div className={styles.resultsBar}>
            <p>
              Showing <strong>{filteredCourses.length}</strong> courses
            </p>
            <span>{activeFilterCount} active filters</span>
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
        </div>
      </div>

      <div className={styles.programBottom}>
        <FeaturedProgram />
      </div>

    </section>
  )
}

export default Courses