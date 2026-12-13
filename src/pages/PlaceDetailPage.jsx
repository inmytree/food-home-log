import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

import usePlaces from '../hooks/usePlaces'
import StarRating from '../components/StarRating'
import EmptyState from '../components/EmptyState'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

import PlaceImage from '../components/PlaceImage'
import './PlaceDetailPage.css'
import { removeUnusedPlaceImage } from '../lib/placeImages'

function PlaceDetailPage() {

    const { id } = useParams()
    const navigate = useNavigate()

    const { places, setPlaces, loading, error } = usePlaces()

    const [saving, setSaving] = useState(false)
    const [actionError, setActionError] = useState("")

    const place = places.find(
        (place) => String(place.id) === id
    )

    // 장소 상태 변경
    async function updateStatus(payload) {

        setSaving(true)
        setActionError("")

        try {
            const { data, error } = await supabase
                .from('places')
                .update({
                    ...payload,
                    updated_at: new Date().toISOString()
                })
                .eq('id', id)
                .select('*')
                .single()

            if (error) throw error

            setPlaces((prev) =>
                prev.map((item) =>
                    String(item.id) === id ? data : item
                )
            )

        } catch (error) {
            setActionError(error.message)

        } finally {
            setSaving(false)
        }
    }

    // 즐겨찾기 변경
    function toggleFavorite() {
        updateStatus({
            is_favorite: !place.is_favorite
        })
    }


    // 맛집 지정 기능
    function toggleBest() {
      updateStatus({
        is_best: !place.is_best
      })
    }

    // 방문 상태 변경
    function toggleVisited() {
        updateStatus({
            is_visited: !place.is_visited
        })
    }

    // 장소 삭제
    async function deletePlace() {

        const confirmed = window.confirm(
            "정말 이 장소를 삭제하시겠습니까?"
        )

        if (!confirmed) return

        setSaving(true)
        setActionError("")

        try {

            const { data, error } = await supabase
                .from('places')
                .delete()
                .eq('id', id)
                .select('id, image_url')
                .single()

            if (error) throw error

            // 삭제된 장소에서 사용하던 사진 정리
            if (data?.image_url) {
                await removeUnusedPlaceImage(data.image_url)
            }

            navigate('/places')

        } catch (error) {

            setActionError(error.message)

        } finally {

            setSaving(false)

        }
    }

    if (loading) return <Loading />

    if (error) return <ErrorState message={error} />

    if (!place) {
        return (
            <main>
                <EmptyState
                    title="장소를 찾을 수 없습니다."
                    message="등록되지 않았거나 삭제된 장소입니다."
                />
                <Link to="/places">목록으로 돌아가기</Link>
            </main>
        )
    }

        return (
        <main className="detail-page">

            <Link to="/places" className="back-link">
                ← 전체 장소
            </Link>

            <article className="place-detail">

                {/* 장소 제목 및 상태 */}

                <div className="detail-header">

                    <div className="detail-heading">

                        <span className="place-category">
                            {place.category}
                        </span>

                        <h1>{place.name}</h1>

                        <StarRating rating={place.rating} />

                    </div>

                    <div className="detail-status-actions">

                        <button
                            type="button"
                            className={`visit-button ${place.is_visited ? 'active' : ''}`}
                            onClick={toggleVisited}
                            disabled={saving}
                            aria-pressed={place.is_visited}
                        >
                            {place.is_visited
                                ? '✓ 방문 완료'
                                : '가고 싶어요'}
                        </button>

                        <button
                            type="button"
                            className={`best-button ${place.is_best ? 'active' : ''}`}
                            onClick={toggleBest}
                            disabled={saving}
                            aria-pressed={place.is_best}
                        >
                            {place.is_best
                                ? '★ 나의 맛집'
                                : '☆ 맛집 지정'}
                        </button>

                        <button
                            type="button"
                            className={`favorite-button ${place.is_favorite ? 'active' : ''}`}
                            onClick={toggleFavorite}
                            disabled={saving}
                            aria-pressed={place.is_favorite}
                        >
                            {place.is_favorite
                                ? '♥ 찜 완료'
                                : '♡ 찜하기'}
                        </button>

                    </div>

                </div>

                {/* 장소 정보 및 사진 */}

                <div className="detail-layout">

                    <div className="detail-content">

                        <h2>장소 정보</h2>

                        <dl className="detail-info">

                            <div className="detail-row">
                                <dt>지역</dt>
                                <dd>{place.region}</dd>
                            </div>

                            <div className="detail-row">
                                <dt>주소</dt>
                                <dd>{place.address || '미등록'}</dd>
                            </div>

                            <div className="detail-row">
                                <dt>대표 메뉴</dt>
                                <dd>{place.menu || '미등록'}</dd>
                            </div>

                            <div className="detail-row">
                                <dt>가격</dt>
                                <dd>
                                    {place.price == null
                                        ? '미등록'
                                        : `${place.price.toLocaleString('ko-KR')}원`}
                                </dd>
                            </div>

                            <div className="detail-row">
                                <dt>방문 날짜</dt>
                                <dd>
                                    {place.visited_at || '미등록'}
                                </dd>
                            </div>

                            <div className="detail-row">
                                <dt>재방문 의사</dt>
                                <dd>
                                    {place.revisit == null
                                        ? '미정'
                                        : place.revisit
                                            ? '있음'
                                            : '없음'}
                                </dd>
                            </div>

                        </dl>

                    </div>

                    <div className="detail-photo">

                        <PlaceImage
                            path={place.image_url}
                            alt={place.name}
                        />

                    </div>

                </div>

                {/* 방문 후기 */}

                <section className="review-section">

                    <h2>나의 방문 후기</h2>

                    <p>
                        {place.review ||
                            '아직 작성된 후기가 없습니다.'}
                    </p>

                </section>

                {/* 지도 및 수정 메뉴 */}

                <div className="detail-actions">

                    <div className="detail-map-actions">

                        {/^https?:\/\//i.test(place.naver_map_url || '') && (
                            <a
                                href={place.naver_map_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="map-button"
                            >
                                네이버 지도 ↗
                            </a>
                        )}

                        {/^https?:\/\//i.test(place.kakao_map_url || '') && (
                            <a
                                href={place.kakao_map_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="map-button"
                            >
                                카카오 지도 ↗
                            </a>
                        )}

                    </div>

                    <div className="detail-edit-actions">

                        <Link
                            to={`/places/${place.id}/edit`}
                            className="primary-button"
                        >
                            장소 정보 수정
                        </Link>

                        <button
                            type="button"
                            className="delete-button"
                            onClick={deletePlace}
                            disabled={saving}
                        >
                            삭제
                        </button>

                    </div>

                </div>

                {saving && (
                    <p role="status" className="detail-feedback">
                        처리 중입니다...
                    </p>
                )}

                {actionError && (
                    <p role="alert" className="form-error">
                        {actionError}
                    </p>
                )}

            </article>

        </main>
    )


}

export default PlaceDetailPage