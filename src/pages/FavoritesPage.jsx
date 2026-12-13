import PlaceList from '../components/PlaceList'

import usePlaces from '../hooks/usePlaces'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'


function FavoritesPage() {

    const { places, loading, error } = usePlaces()

    const favorites = places.filter(
        (place) => place.is_favorite
    )

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <ErrorState message={error} />
    }

    return (
        <main>
            <h1>나의 즐겨찾기</h1>

            <p>총 {favorites.length}개의 장소</p>

            <PlaceList
                places={favorites}
                emptyTitle="찜한 장소가 없습니다."
                emptyMessage="마음에 드는 장소를 찜해 보세요."
            />
        </main>
    )
}

export default FavoritesPage