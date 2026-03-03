import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Eye, Heart } from "lucide-react";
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
  level,
 
}: DigimonCardProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(`digimon/${id}`); //url friendly
  };
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50">
      <div className="relative h-64">
        <img
          src={image}
          alt={name}
          className="object-cover transition-all duration-500 group-hover:scale-110 absolute top-[-30px] w-full h-[410px] "
          onClick={handleClick}
        />

        {/* Status indicator */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full  bg-green-500 }`} />
          <Badge
            variant="secondary"
            className="text-xs bg-white/90 text-gray-700"
          >
            {level}
          </Badge>
        </div>

        {/* Favorite button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 right-3 bg-white/90 hover:bg-white"
          // onClick={() => toggleFavorite(heroData)}
        >
          <Heart
          // className={`h-4 w-4 ${
          //   // isFavorite(heroData)
          //     ? " fill-red-500 text-red-500"
          //     : "text-gray-500"
          // }`}
          />
        </Button>

        {/* View details button */}
        <Button
          size="sm"
          variant="ghost"
          className="absolute bottom-3 left-3 bg-white/90 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Eye className="h-4 w-4 text-gray-600" />
        </Button>
      </div>

      <CardHeader className="py-3 z-10 bg-gray-100/50 backdrop-blur-sm relative top-1 group-hover:top-[-10px] transition-all duration-300">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-bold text-lg leading-tight">{name}</h3>
            <p className="text-sm text-gray-600">{name}</p>
          </div>
          <Badge className="text-xs bg-green-100 text-green-800 border-green-200">
            TEST
          </Badge>
        </div>
        {/* <Badge variant="outline" className="w-fit text-xs">
          {heroData.team}
        </Badge> */}
      </CardHeader>
    </Card>
    // <div className="card">
    //   {image && (
    //     <img src={image} alt={name} className="image" onClick={handleClick} />
    //   )}
    //   <h3 className="name">{name}</h3>
    //   {/* <p className="details">Nivel: {level}</p> */}
    //   {/* <p className="details">Tipo(s): {types}</p> */}
    //   {/* <p className="details">Atributo: {attribute}</p> */}
    // </div>
  );
};
