import { useNavigate } from "react-router";

interface DigimonCardProps {
  id: number;
  name: string;
  image?: string;
  level?: string;
  types?: string;
  attribute?: string;
}
export const DigimonCard = ({
  id,
  name,
  image,
  // level,
  // types,
  // attribute,
}: DigimonCardProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`digimon/${id}`); //url friendly
  };
  return (
    <div className="card">
      {image && (
        <img src={image} alt={name} className="image" onClick={handleClick} />
      )}
      <h3 className="name">{name}</h3>
      {/* <p className="details">Nivel: {level}</p> */}
      {/* <p className="details">Tipo(s): {types}</p> */}
      {/* <p className="details">Atributo: {attribute}</p> */}
    </div>
  );
};
