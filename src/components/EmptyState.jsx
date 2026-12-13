function EmptyState({
    title = "표시할 데이터가 없습니다.",
    message = "새로운 장소를 등록해 보세요."
}) {
    return (
        <div className="empty-state">
            <span className="empty-icon">🍽️</span>
            <h2>{title}</h2>
            <p>{message}</p>
        </div>
    )
}

export default EmptyState