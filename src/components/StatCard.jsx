function StatCard({ label, value, icon }) {
    return (
        <article className="stat-card">
            <span className="stat-icon">{icon}</span>
            <strong>{value}</strong>
            <span>{label}</span>
        </article>
    )
}

export default StatCard