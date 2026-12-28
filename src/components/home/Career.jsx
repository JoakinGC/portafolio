import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { useTranslation } from "react-i18next";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { styles } from "../../styles";
import { career } from "../../constants";

const Career = () => {
  const { t } = useTranslation();

  return (
    <section
      id="work"
      className={`${styles.padding} career scroll-mt-16 max-w-7xl mx-auto relative z-0`}
    >
      <p className={styles.sectionSubText}>{t("career.subtitle")}</p>
      <h2 className={styles.sectionHeadText}>{t("career.title")}</h2>

      <div className="mt-12">
        <VerticalTimeline animate={false} lineColor="#915EFF">
          {career.map(({ id, type, tags }) => {
            const points = t(`career.${id}.points`, {
              returnObjects: true,
              defaultValue: [],
            });

            return (
              <VerticalTimelineElement
                key={id}
                date={t(`career.${id}.date`)}
                iconStyle={{
                  background: type === "work" ? "#915EFF" : "#0f766e",
                  color: "#fff",
                }}
                icon={type === "work" ? <FaBriefcase /> : <FaGraduationCap />}
              >
                <h3 className={`${styles.cardText} text-[22px] font-bold`}>
                  {t(`career.${id}.role`)}
                </h3>
                <p className="career-place">{t(`career.${id}.place`)}</p>
                {points.length > 0 && (
                  <ul className="career-points">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {tags && (
                  <div className="career-tags">
                    {tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                )}
              </VerticalTimelineElement>
            );
          })}
        </VerticalTimeline>
      </div>

      <h3 className={`${styles.cardText} text-[22px] font-bold mt-8`}>
        {t("career.languages")}
      </h3>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 text-secondaryLight dark:text-secondary">
        {t("career.languageList", { returnObjects: true }).map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
    </section>
  );
};

export default Career;
