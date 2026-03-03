import { useEffect } from "react";
import { useDigimon } from "../../hooks/useDigimon";
import { DigimonCard } from "../digimon/DigimonCard";
import { SearchPage } from "../search/SearchPage";

export const HomePage = () => {
  const {
    digimons,
    loading,
    error,
    loadDigimons,
    // searchByName,
    // searchByLevel,
  } = useDigimon();
  //   const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadDigimons();
  }, [loadDigimons]);

  //   const handleSearch = () => {
  //     if (searchTerm) {
  //       searchByName(searchTerm);
  //     } else {
  //       loadDigimons();
  //     }
  //   };
  console.log({ digimons });

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div>
      <h1>Digimon App</h1>

      <SearchPage />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {digimons?.map((digimon) => (
          <DigimonCard
            key={digimon.id}
            name={digimon.name}
            image={digimon.image}
            id={digimon.id}
            // level={digimon.levels[0]?.level || ""}
            // types={digimon.types.map((t) => t.type).join(", ")}
            // attribute={digimon.attributes[0]?.attribute || ""}
          />
        ))}
      </div>
    </div>
  );
};
