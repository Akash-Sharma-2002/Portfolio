import React from "react";
import style from './Stats.module.css'

const Stats = () => {
  return (
    <div className={style.stats}>
      <div className={style.key}>
        <h1>8</h1>
        <p>VERIFIED SKILLS</p>
      </div>
      <div className={style.key}>
        <h1>4</h1>
        <p>PROFESSIONAL PROJECTS</p>
      </div>
      <div className={style.key}>
        <h1>200+</h1>
        <p>DSA PROBLEMS SOLVED </p>
      </div>
    </div>
  );
};

export default Stats;
