function Loading({ message = "정보를 불러오는 중입니다." }) {
    return (
        <div className="loading-state">
            <div className="spinner"></div>
            <p>{message}</p>
        </div>
    )
}

export default Loading