export const Input = ( {name}) => {
  return (
    <div>
      <p>{name}:</p>
      <input type="text" className="bg-white text-gray-900 rounded p-1 ml-2" />
    </div>
  );
};
