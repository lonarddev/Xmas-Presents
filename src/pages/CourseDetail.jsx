import { useParams } from "react-router-dom";

export default function CourseDetail() {
    //preciso de fazer uma chamada à Api para buscar o curso específico, e para isso preciso do parametro da rota
    let {name} = useParams();
    console.log(name)
  
  return <>
      <p>Nome do Curso:</p>
      <p>Regime</p>
      <p>Conteudo:</p>
    </>

}
