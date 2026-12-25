import styles from './style.module.scss';
import { motion } from 'framer-motion';
import Rounded from '../../common/RoundedButton';
import { scrollToSection } from '../../lib/scrollToSection';

const services = [
  "Facebook & Instagram ads",
  "Landing pages made for the ads",
  "Product and video ad testing",
  "Order tracking and reporting",
];

// Meta Ads Manager, dermoflex.lab ad account, whole account, read on 25 Dec 2026.
// Cost per order = total ad spend / orders, message and lead campaigns included.
const results = [
  { value: "940", label: "orders" },
  { value: "$2.34", label: "ad spend per order" },
  { value: "431K", label: "people reached" },
  { value: "1,055", label: "conversations started" },
];

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function MediaBuying() {
  return (
    <section id="media-buying" className={styles.mediaBuying}>
      <div className={styles.body}>
        <div className={styles.intro}>
          <h2>Media buying</h2>
          <div>
            <p>I build the store, then I run the ads that bring the orders.</p>
            <ul>
              {services.map((service) => <li key={service}>{service}</li>)}
            </ul>
          </div>
        </div>

        <h3>Results for Dermoflex, hair care in Algeria</h3>
        <dl className={styles.results}>
          {results.map(({ value, label }, index) => (
            <motion.div
              key={label}
              variants={reveal}
              custom={index}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              <dt>{label}</dt>
              <dd>{value}</dd>
            </motion.div>
          ))}
        </dl>
        <p className={styles.source}>
          Meta Ads, 1 November to 25 December 2026. Orders as tracked by Meta.
        </p>

        <a href="#contact" onClick={scrollToSection} className={styles.cta}>
          <Rounded>
            <p>Talk about your ads</p>
          </Rounded>
        </a>
      </div>
    </section>
  );
}
