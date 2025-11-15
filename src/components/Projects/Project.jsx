import React from "react";
import style from "./Projects.module.css";
import { projectImg } from "../../assets/asset";

const Project = () => {
  return (
    <div className={style.projectSection}>
      <h1 className={style.heading}>Some Of My Projects</h1>
      <div className={style.projectContainer}>
        {projectImg.map((item, index) => {
          return (
            <div className={style.projectCard} key={index}>
              <img src={item.img} alt="" className={style.projectImg} />
              <div className={style.projectContent}>
                <h1 className={style.projectTitle}>{item.name}</h1>
                <p className={style.projectInfo}>{item.description}</p>
                <div className={style.projectBtnGrp}>
                  <button className={`${style.projectBtn} ${style.github}`}>
                    <a
                      href={item.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github repo
                    </a>
                  </button>
                  <button className={`${style.projectBtn} ${style.live}`}>
                    <a
                      href={item.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      see live
                    </a>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Project;
