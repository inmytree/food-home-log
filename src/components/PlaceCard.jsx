import { Link } from 'react-router-dom'
import StarRating from './StarRating'
import PlaceImage from './PlaceImage'
import './PlaceCard.css'

function PlaceCard({ place, number }) {
  return (
    <Link
      to={`/places/${place.id}`}
      className="place-card-link"
    >
      <article className="place-card">

        <div className="place-card-photo">
          <PlaceImage
            path={place.image_url}
            alt={place.name}
          />
        </div>

        <div className="place-card-content">

          <div className="place-card-top">
            <span className="place-number">
              {number}
            </span>

            <span className="place-category">
              {place.category}
            </span>

            {place.is_best && (
              <span className="best-badge">
                ★ 나의 맛집
              </span>
            )}
          </div>

          <h2>{place.name}</h2>
          <p>{place.region}</p>

          <div className="place-card-extra">
            <p>{place.menu || '대표메뉴 미등록'}</p>

            <p>
              {place.price != null
                ? `${place.price.toLocaleString()}원`
                : '가격 미등록'}
            </p>

            <StarRating rating={place.rating} />
          </div>

          <span className="visit-status">
            {place.is_visited ? '방문 완료' : '가고 싶어요'}
          </span>

        </div>
      </article>
    </Link>
  )
}

export default PlaceCard