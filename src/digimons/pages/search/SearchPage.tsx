export const SearchPage = () => {
  return (
    <>
      <input
        type="text"
        onChange={(e) => console.log(e.target.value)}
        placeholder="Buscar por nombre"
      />
      <button>Buscar</button>
    </>
  );
};
