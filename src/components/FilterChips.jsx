export default function FilterChips({ options, selected, onToggle, label }) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      {label && (
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400 mr-1">
          {label}:
        </span>
      )}
      {options.map((option) => {
        const isSelected = selected.includes(option)
        return (
          <button
            key={option}
            onClick={() => onToggle(option)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
              isSelected
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
