import React from "react";
import style from "./TimeLine.module.css";

const TimeLine = () => {
  const cards = [
    { timespan: "2017-18", title: "Matriculation" },
    { timespan: "2019-20", title: "Intermediate" },
    { timespan: "2022-25", title: "Graduation" },
  ];
  return (
    <div className={style.timeline}>
      <h1 className={style.heading}>Education & Experiences</h1>
      <div className={style.container}>
        {cards.map((item, index) => {
          return (
            <div className={style.card} key={index}>
              <div className={style.cardBody}>
                <h1 className={style.cardTitle}>{item.timespan}</h1>
                <p className={style.cardDetail}>
                  <strong>{item.title}</strong>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimeLine;
