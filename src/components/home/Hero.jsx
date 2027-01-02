"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { styles } from "../../styles";
import { ComputersCanvas } from "../canvas";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className={`relative w-full h-screen min-h-[560px] mx-auto flex flex-col`}>
      <div
        className={`mt-[120px] w-full max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        {/* h-0: la línea decorativa no cuenta para el alto del texto */}
        <div className='flex flex-col items-center mt-5 h-0'>
          <div className='w-5 h-5 shrink-0 rounded-full bg-[#915EFF]' />
          <div className='w-1 sm:h-80 h-40 shrink-0 violet-gradient' />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText}`}>
            {t("Hi, I'm Joaquin")} <span className='text-[#915EFF]'>{t("name")}</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 `}>
            {t("developer full stack, user interfaces and web applications")}
          </p>
        </div>
      </div>

      {/* El iMac ocupa algo más de la mitad inferior de su lienzo. Con un 175 % del
          hueco libre, nunca sube por encima del texto en ventanas bajas. */}
      <div className='relative flex-1 min-h-0'>
        <div className='absolute inset-x-0 bottom-0 h-[min(max(100vh,560px),175%)]'>
          <ComputersCanvas />
        </div>
      </div>

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
