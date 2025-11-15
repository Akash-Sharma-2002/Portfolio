import React from "react";
import style from "./SocialMedia.module.css";
import Stats from "./Stats";
import { socialImg } from "../../assets/asset";

const SocialMedia = () => {
  return (
    <div className={style.socialMedia}>
      <Stats />
      <div className={style.socialMediaContents}>
        {socialImg.map((item, index) => {
          return (
            <div className={style.icons} key={index}>
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <img src={item.img} alt="" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SocialMedia;
