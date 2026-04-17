const RecipeCard = () => {
  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow-sm">

      <img
        src="https://images.unsplash.com/photo-1603133872878-684f208fb84b"
        className="w-full h-24 object-cover"
      />

      <div className="p-2">
        <h3 className="text-xs font-semibold">
          Creamy Pasta
        </h3>
        <p className="text-[10px] text-gray-400">
          30 mins • Easy
        </p>
      </div>

    </div>
  );
};

export default RecipeCard;