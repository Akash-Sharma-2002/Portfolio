import React from "react";
import style from "./Skills.module.css";
import { SkillImg } from "../../assets/asset";

const Skills = () => {
  return (
    <div className={style.skillSection}>
      <h1 className={style.heading}>Skills</h1>
      <div className={style.skillContainer}>
        {SkillImg.map((item, index) => {
          return (
            <div className={style.skillCard} key={index}>
              <div className={style.skillLevel}>{item.level}</div>
              <img src={item.img} alt="" className={style.skillImage} />
              <h3 className={style.skillName}>{item.name}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
