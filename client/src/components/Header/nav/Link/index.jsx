import styles from './style.module.scss';
import { motion } from 'framer-motion';
import { slide, scale } from '../../animation';
import { scrollToSection } from '../../../../lib/scrollToSection';

export default function Index({data, isActive, setSelectedIndicator, closeMenu}) {
  
    const { title, href, index} = data;
  
    return (
      <motion.div 
        className={styles.link} 
        onMouseEnter={() => {setSelectedIndicator(href)}} 
        custom={index} 
        variants={slide} 
        initial="initial" 
        animate="enter" 
        exit="exit"
      >
        <motion.div 
          variants={scale} 
          animate={isActive ? "open" : "closed"} 
          className={styles.indicator}>
        </motion.div>
        <a href={href} onClick={(e) => {scrollToSection(e); closeMenu()}}>{title}</a>
      </motion.div>
    )
}