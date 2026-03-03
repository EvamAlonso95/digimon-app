import { useState, useCallback } from "react";
import type { Digimon } from "../pages/digimon/types/digimon.interface";
import { digimonApiService } from "../api/digimonApi";

export const useDigimon = () => {
  const [digimons, setDigimons] = useState<Digimon[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadDigimons = useCallback(
    async (page: number = 0, size: number = 12) => {
      setLoading(true);
      setError(null);
      try {
        const data = await digimonApiService.getAllDigimons(page, size);

        // Asume que data es { content: Digimon[] }, ajusta si es diferente
        setDigimons(data.content || data);
      } catch (err) {
        setError("Error al cargar los Digimons");
        console.error(err);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const searchByName = useCallback(async (name: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await digimonApiService.searchByName(name);
      console.log({ data });
      setDigimons(data.content || data);
    } catch (err) {
      setError("Error al buscar Digimon");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchByLevel = useCallback(async (level: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await digimonApiService.searchByLevel(level);

      setDigimons(data.content || data);
    } catch (err) {
      setError("Error al buscar por nivel");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    digimons,
    loading,
    error,
    loadDigimons,
    searchByName,
    searchByLevel,
  };
};
