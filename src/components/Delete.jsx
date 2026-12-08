import { useState } from "react";
import ButtonComponent from "./buttonComponent";

export default function Delete() {
  const [myDelete, setDelete] = useState(false);

  console.log(myDelete);

  return (
    <div>
      {myDelete && (
        <div data-testid="alert" id="alert" onClick={() => setDelete(false)}>
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <ButtonComponent>Proceed</ButtonComponent>
        </div>
      )}

      {!myDelete && (
        <ButtonComponent functionForClick={() => setDelete(true)}>
          Delete
        </ButtonComponent>
      )}
    </div>
  );
}
