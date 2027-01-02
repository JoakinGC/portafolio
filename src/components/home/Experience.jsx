import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import "react-vertical-timeline-component/style.min.css";
import Img from "../generic/Img";
import { SectionWrapper } from "../../hoc";
import { useTranslation } from "react-i18next";
import "react-vertical-timeline-component/style.min.css";
import "../../styles/global.scss";
import { experience } from "../../constants";
import {styles} from "../../styles";


const ExperienceCard = ({ item }) => {
  const { t } = useTranslation();
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
  });

  const y = useTransform(scrollYProgress, [0, 1], [-300, 300]);

  return (
    <section>
      <div className="container  text-black dark:text-white">
        <div className="wrapper">
          <div className={`imageContainer ${item.vertical ? 'vertical' : ''}`} ref={ref}>
            <Img src={item.img} alt={t(item.title)} className="w-full h-auto rounded-lg" />
          </div>
          <motion.div className="textContainer" style={{ y }}>
            <h3>{t(item.title)}</h3>
            <p>{t(item.desc)}</p>
            <div className="buttons mx-auto">
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="demoButton">{t("see")}</a>
              )}
              {item.linkGitHub && (
                <a href={item.linkGitHub} target="_blank" rel="noopener noreferrer" className="codeButton">
                  <FaGithub className="mr-2" /> {t("seeCode")}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};


const Experience = () => {
  const { t } = useTranslation();
  const ref = useRef();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["end end", "start start"],
  });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="portfolio" ref={ref}>
      <div className="progress">
        <h2>{t("Featured Works")}</h2>
        <motion.div style={{ scaleX }} className={`progressBar ${styles.bgProgressbar}`}></motion.div>
      </div>
      {experience.map((item) => (
        <ExperienceCard item={item} key={item.id} />
      ))}
    </div>
  );
};

export default SectionWrapper(Experience, "featured");
