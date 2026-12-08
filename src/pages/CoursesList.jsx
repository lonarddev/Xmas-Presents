import { Link } from "react-router-dom"


export default function CoursesList(){
    
    return<>
    <p>Lista de Cursos</p>
    <ul>
        <li>Software Developer <Link to='/course-detail/sd'>aqui</Link></li>
        <li>Data Analyst <Link to='/course-detail/da'>aqui</Link></li>
    </ul>
    </>
}
 