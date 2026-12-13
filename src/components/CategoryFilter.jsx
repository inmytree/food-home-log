function CategoryFilter({ selected, onChange }) {

    const categories = ['전체', '식당', '카페', '술집']

    return (
        <div className="category-filter">

            {categories.map((category) => (
                <button
                    key={category}
                    className={selected === category ? "filter-button active" : "filter-button"}
                    onClick={() => onChange(category)}
                >
                    {category}
                </button>
            ))}

        </div>
    )
}

export default CategoryFilter