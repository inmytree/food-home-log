function ErrorState({ message }) {
    return (
        <div className="error-state">
            <h2>데이터를 불러오지 못했습니다.</h2>
            <p>{message}</p>
        </div>
    )
}

export default ErrorState