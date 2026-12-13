import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { removeUnusedPlaceImage } from '../lib/placeImages'

import usePlaces from '../hooks/usePlaces'
import PlaceForm from '../components/PlaceForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'

function PlaceEditPage() {

    const { id } = useParams()
    const navigate = useNavigate()

    const { places, loading, error } = usePlaces()

    const place = places.find(
        (place) => String(place.id) === id
    )

    async function updatePlace(payload) {

        const { error } = await supabase
            .from('places')
            .update(payload)
            .eq('id', id)
            .select('id')
            .single()

        if (error) throw error

        // 새로운 사진으로 교체한 경우 기존 사진 정리
        if (
            payload.image_url &&
            place.image_url &&
            payload.image_url !== place.image_url
        ) {
            await removeUnusedPlaceImage(place.image_url)
        }

        navigate(`/places/${id}`)
    }

    if (loading) return <Loading />

    if (error) return <ErrorState message={error} />

    if (!place) return <EmptyState title="장소를 찾을 수 없습니다." />

    return (
        <main>
            <PlaceForm
                key={id}
                initialPlace={place}
                onSave={updatePlace}
            />
        </main>
    )
}

export default PlaceEditPage