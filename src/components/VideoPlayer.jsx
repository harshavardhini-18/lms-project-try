import { forwardRef } from 'react'
import styles from './VideoPlayer.module.css'

const VideoPlayer = forwardRef(function VideoPlayer({ title, src, poster }, ref) {
  return (
    <section className={styles.playerSection} aria-label={`${title} video player`}>
      <video
        ref={ref}
        className={styles.video}
        controls
        preload="metadata"
        poster={poster}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  )
})

export default VideoPlayer
