import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import PlaceForm from '../components/PlaceForm'

function PlaceCreatePage() {

    const navigate = useNavigate()

    async function createPlace(payload) {

        const { data, error } = await supabase
            .from('places')
            .insert(payload) // DB에 새로운 데이터 등록
            .select('id') // 등록된 데이터에서 ID 반환
            .single() // 결과를 배열이 아닌 하나의 객체로 반환

        if (error) throw error

        navigate(`/places/${data.id}`) // 지정한 페이지로 이동
    }

    return (
        <main>
            <h1>새로운 장소 등록</h1>

            <PlaceForm onSave={createPlace} />
        </main>
    )
}

export default PlaceCreatePage