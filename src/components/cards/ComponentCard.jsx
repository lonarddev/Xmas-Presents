import reactLogo from '../../assets/react.svg';

export default function ComponentCard({title, description}){
return(
     <div className="c-card">
        <h3>{title}</h3>
        <h6>{description}</h6>
        <img src={reactLogo} alt="" />
    </div>
)
}