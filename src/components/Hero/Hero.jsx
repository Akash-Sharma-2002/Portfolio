import React from "react";
import style from "./Hero.module.css";
import { asset } from "../../assets/asset";
import { down, pDF } from "../../assets/asset";

const Hero = () => {
  return (
    <div className={style.hero}>
      <div className={style.bio}>
        <h1 className={style.intro}>
          Hi, I'm <br />
          Akash <br />
          Sharma
        </h1>
        <p className={style.desc}>
          A Computer Science student who has been recently graduated and ready
          to apply the known skills effectively in your orgaization.
        </p>
      </div>
      <div className={style.profile}>
        <img src={asset.hero} alt="" />
        <div className={style.button}>
          <p>Download my Curriculum-Viate</p>
          <a href={pDF} download="Akash-Sharma-CV">
           <button><img src={down} alt="" className={style.buttonImg} /> Download CV</button> 
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
