interface FilterCategoryProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const FilterCategory = ({ categories, activeCategory, onSelectCategory }: FilterCategoryProps) => {
  return (
    <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex gap-3 justify-start md:justify-center min-w-max px-4">
        <button
          onClick={() => onSelectCategory('Todos')}
          className={`
            px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border
            ${activeCategory === 'Todos' 
              ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-200' 
              : 'bg-white text-teal-700 border-teal-100 hover:border-teal-300 hover:bg-teal-50'}
          `}
        >
          Todos
        </button>
        
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`
              px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border
              ${activeCategory === category 
                ? 'bg-teal-600 text-white border-teal-600 shadow-md shadow-teal-200' 
                : 'bg-white text-teal-700 border-teal-100 hover:border-teal-300 hover:bg-teal-50'}
            `}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};
