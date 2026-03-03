interface DigimonCardProps {
  name: string;
  image?: string;
  level?: string;
  types?: string;
  attribute?: string;
}
export const DigimonCard = ({
  name,
  image,
  // level,
  // types,
  // attribute,
}: DigimonCardProps) => {
  return (
    <div className="card">
      {image && <img src={image} alt={name} className="image" />}
      <h3 className="name">{name}</h3>
      {/* <p className="details">Nivel: {level}</p> */}
      {/* <p className="details">Tipo(s): {types}</p> */}
      {/* <p className="details">Atributo: {attribute}</p> */}
    </div>
  );
};
