function StarRating({ rating }) {
    if (rating == null) {
        return <span>미평가</span>
    }

    return (
        <span className="star-rating">
            {"★".repeat(rating)}
            {"☆".repeat(5 - rating)}
            <span className="rating-number"> {rating}.0</span>
        </span>
    )
}

export default StarRating