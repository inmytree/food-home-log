function RegionFilter({ regions, selected, onChange }) {
    return (
        <select
            className="region-filter"
            value={selected}
            onChange={(event) => onChange(event.target.value)}
        >
            <option value="전체">전체 지역</option>

            {regions.map((region) => (
                <option key={region} value={region}>
                    {region}
                </option>
            ))}
        </select>
    )
}

export default RegionFilter