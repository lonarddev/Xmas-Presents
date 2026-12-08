import ButtonComponent from "./buttonComponent";
import "./CourseGoal.css";
import { useState } from "react";
import { EXAMPLES } from "../data/coreConcepts";

export default function CourseGoal({
  title = "Software Developer",
  description,
}) {
  // HOOKS DO REACT: USESTATE
  const [myCourse, setMyCourse] = useState();

  // console.log(EXAMPLES);

  function handleClick(message) {
    setMyCourse(message);
    
  }

  return (
    <div className="course-goal">
      <h2>TITLE:{title}</h2>
      <p>DESCRIPTION:{description}</p>
      <menu>
        <ButtonComponent
          isActive={myCourse == "jsx"}
          functionForClick={() => handleClick("jsx")}
        >
          JSX
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse == "props"}
          functionForClick={() => handleClick("props")}
        >
          Props
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse == "state"}
          functionForClick={() => handleClick("state")}
        >
          State
        </ButtonComponent>
      </menu>
      <div>
        {!myCourse ? (
          <p>Selecciona uma opção:</p>
        ) : (
          <div>
            <p>{EXAMPLES[myCourse].title}</p>
            <p>{EXAMPLES[myCourse].description}</p>
            <p>{EXAMPLES[myCourse].code}</p>
          </div>
        )}
      </div>
    </div>
  );
}
