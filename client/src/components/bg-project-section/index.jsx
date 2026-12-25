import { useRef } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion';
import styles from './style.module.scss'
import { projects } from '../../data/data.js';
import Double from './components/Double';

export default function index() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  })
  const height = useTransform(scrollYProgress, [0, 0.9], [50, 0])

  return (
    <main ref={container} className={styles.main}>
      <h1>We use design and technology to create brands and products that perform, delight, and scale.</h1>
      <div className={styles.gallery}>
        <Double projects={[projects[0], projects[1]]}/>
        {/* <Double projects={[projects[2], projects[3]]} reversed={true}/> */}
        {/* <Double projects={[projects[4], projects[5]]}/> */}
        {/* <Double projects={[projects[6], projects[7]]} reversed={true}/> */}
      </div>
      {/* curved edge that uncovers the Contact section */}
      <motion.div style={{height}} className={styles.circleContainer}>
        <div className={styles.circle}></div>
      </motion.div>
    </main>
  )
}
