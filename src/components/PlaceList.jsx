import PlaceCard from './PlaceCard'
import EmptyState from './EmptyState'

function PlaceList({
  places = [],
  startIndex = 0,
  emptyTitle = '등록된 장소가 없습니다.',
  emptyMessage = '새로운 장소를 등록해 보세요.'
}) {
  if (places.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        message={emptyMessage}
      />
    )
  }

  return (
    <div className="place-grid">
      {places.map((place, index) => (
        <PlaceCard
          key={place.id}
          place={place}
          number={startIndex + index + 1}
        />
      ))}
    </div>
  )
}

export default PlaceList