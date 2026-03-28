import CourseCard from '../components/CourseCard'
import { courses } from '../data/coursesData'
import styles from './Courses.module.css'
import FeaturedProgram from '../components/FeaturedProgram'

function Courses() {
  return (
    <section className={styles.page}>

      {/* ✅ TOP BANNER (NEW) */}
      <FeaturedProgram />

      {/* ✅ EXISTING HEADER */}
      <div className={styles.topBar}>
        <div>
          <p className={styles.eyebrow}>All Free Courses</p>
          <h1 className={styles.heading}>Find your next skill-up course</h1>
        </div>

        <div className={styles.actions}>
          <button type="button">Sort By ▾</button>
          <button type="button">Explore ▾</button>
          <button type="button">Search</button>
        </div>
      </div>

      {/* OPTIONAL FILTERS */}
      {/*
      <div className={styles.filters}>
        <span className={styles.activeFilter}>All Languages</span>
        <span>English</span>
        <span>Tamil</span>
        <span>Hindi</span>
        <span>Telugu</span>
        <span>Malayalam</span>
        <span>Kannada</span>
        <span>Vietnamese</span>
      </div>
      */}

      {/* ✅ COURSE GRID */}
      <div className={styles.grid}>
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

    </section>
  )
}

export default Courses