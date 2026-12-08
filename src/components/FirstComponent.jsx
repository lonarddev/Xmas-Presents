import ButtonComponent from "./buttonComponent";

// primeiro componente
export default function FirstComponent() {
  return (
    <>
      <p>Primeiro componente de React!</p>
      {/* <p>cucu</p> */}
        <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
    </>
  );
}
