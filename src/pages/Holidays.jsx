import Places from "../components/places/Places";
import { useState, useEffect } from "react";
import { updatePlaces } from "../http";

export default function Holidays() {
  const [holidays, setHolidays] = useState([]);
  const [userPlaces, setUserPlaces] = useState([]);

  function updateVisualUserPlaces(onSelectPlace) {
    //tomar conta e actualizar visualmente o react
    setUserPlaces((prevPickedPlaces) => {
      if (!prevPickedPlaces) {
        prevPickedPlaces = [];
      }
      if (prevPickedPlaces.some((place) => place.id === onSelectPlace.id)) {
        return prevPickedPlaces;
      }
      //manda os dados actualizados para a api
      updatePlaces([onSelectPlace, ...prevPickedPlaces]);


      return [onSelectPlace, ...prevPickedPlaces];
    });
  }

  //função que remove o lugar
  function removePlace(placeToDelete){

    // O filter() percorre o array e devolve uma lista nova APENAS com os
    // lugares cujo 'id' seja diferente do lugar em que acabaste de clicar.
    const updatedPlaces = userPlaces.filter(
      (place) => place.id !== placeToDelete.id);
 
    //Atualiza o para remover a imagem imediatamente visualment
    setUserPlaces(updatedPlaces);

    //actualizar dados no servidor, para que quando eu faça refresh ele carregue os dados 'guardados'
    updatePlaces(updatedPlaces); // Manda a lista atualizada para a API


  }

  //carrega os lugares disponíveis
  useEffect(() => {
    fetch("http://localhost:3000/places")
      .then((response) => {
        return response.json();
      })
      .then((resData) => {
        setHolidays(resData.places);
      });
  }, []);

  //carrega os dados que o user escolheu da api
  useEffect(() => {
    fetch("http://localhost:3000/user-places")
      .then((response) => response.json())
      .then((resData) => {
        setUserPlaces(resData.places);
      });
  }, []);

  return (
    <div>
      <h5>As minhas viagens</h5>
      <Places
        title="Lugares escolhidos"
        fallbackText="Ainda não escolheste nenhum lugar, vamos lá sonhar"
        places={userPlaces}
        onSelectPlace={removePlace}
      />

      <Places
        title="Lugares Disponíveis para visitar"
        fallbackText="Não existem lugares disponíveis"
        places={holidays}
        onSelectPlace={updateVisualUserPlaces}
      />
    </div>
  );
}