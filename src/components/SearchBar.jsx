function SearchBar({ value, onChange }) {
    return (
        <input
            className="search-input"
            type="text"
            placeholder="장소 이름을 검색하세요."
            value={value}
            onChange={(event) => onChange(event.target.value)}
        />
    )
}

export default SearchBar