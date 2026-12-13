import { useState } from 'react'
import './PlaceForm.css'

import ImageUpload from './ImageUpload'
import {
    uploadPlaceImage,
    removeUnusedPlaceImage
} from '../lib/placeImages'

function PlaceForm({ initialPlace = {}, onSave }) {

    const isEdit = Boolean(initialPlace.id)

    const [photo, setPhoto] = useState(null)

    const [form, setForm] = useState({
        name: initialPlace.name ?? "",
        category: initialPlace.category || '식당',
        is_best: initialPlace.is_best ?? false,
        region: initialPlace.region ?? "",
        address: initialPlace.address ?? "",
        menu: initialPlace.menu ?? "",
        price: initialPlace.price ?? "",
        rating: initialPlace.rating ?? "",
        review: initialPlace.review ?? "",
        is_visited: initialPlace.is_visited ?? false,
        is_favorite: initialPlace.is_favorite ?? false,
        revisit: initialPlace.revisit == null
            ? ""
            : String(initialPlace.revisit),
        visited_at: initialPlace.visited_at ?? "",
        naver_map_url: initialPlace.naver_map_url ?? "",
        kakao_map_url: initialPlace.kakao_map_url ?? ""
    })

    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")

    function handleChange(event) {

        const { name, value, type, checked } = event.target

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    async function handleSubmit(event) {

        event.preventDefault()
        setError("")

        if (!form.name.trim() || !form.region.trim()) {
            setError("장소 이름과 지역을 입력해 주세요.")
            return
        }

        setSaving(true)

        let uploadedPath = null

        try {
            const payload = {
                ...form,
                name: form.name.trim(),
                is_best: form.is_best,
                region: form.region.trim(),
                price: form.price === "" ? null : Number(form.price),
                rating: form.rating === "" ? null : Number(form.rating),
                visited_at: form.visited_at || null,
                revisit: form.revisit === ""
                    ? null
                    : form.revisit === "true",
                updated_at: new Date().toISOString()
            }

            for (const url of [
                payload.naver_map_url,
                payload.kakao_map_url
            ]) {
                if (url && !/^https?:\/\//i.test(url)) {
                    throw new Error("지도 링크는 http 또는 https 주소를 입력해 주세요.")
                }
            }

            if (photo) {
                uploadedPath = await uploadPlaceImage(photo)
                payload.image_url = uploadedPath
            }

            await onSave(payload)

        } catch (error) {

            // 명확하게 확인된 DB 저장 실패 코드
            const confirmedSaveFailure = [
                '23502',
                '23503',
                '23505',
                '23514',
                '22P02',
                '22003',
                '22007',
                '42501'
            ].includes(error?.code)

            // DB 저장 실패가 명확한 경우에만 새 사진 정리
            if (uploadedPath && confirmedSaveFailure) {
                await removeUnusedPlaceImage(uploadedPath)
            }

            if (uploadedPath && !confirmedSaveFailure) {
                setError(
                    "저장 결과를 확인해 주세요. " +
                    "다시 등록하기 전에 목록에서 저장 여부를 확인해 주세요."
                )
            } else {
                setError(error.message)
            }

        } finally {

            setSaving(false)

        }
    }

    return (
        <form
            className={`place-form ${isEdit ? 'place-form--edit' : ''}`}
            onSubmit={handleSubmit}
            aria-busy={saving}
        >

            {/* 수정 페이지 상단 저장 영역 */}

            {isEdit && (
                <div className="edit-form-toolbar">

                    <div className="edit-form-heading">

                        <h1>장소 정보 수정</h1>

                        <button
                            type="submit"
                            className="primary-button edit-save-button"
                            disabled={saving}
                        >
                            {saving
                                ? '저장 중...'
                                : '수정 내용 저장'}
                        </button>

                    </div>

                    {error && (
                        <p className="form-error" role="alert">
                            {error}
                        </p>
                    )}

                </div>
            )}

            <fieldset disabled={saving}>

                <div className="form-layout">

                    {/* 왼쪽 사진 영역 */}

                    <section className="form-photo-section">

                        <h2>대표 사진</h2>

                        <ImageUpload
                            file={photo}
                            onChange={setPhoto}
                            existingPath={initialPlace.image_url}
                        />

                    </section>

                    {/* 오른쪽 입력 영역 */}

                    <div className="form-fields">

                        {/* 기본 정보 */}

                        <section className="form-section">

                            <div className="form-section-heading">
                                <h2>기본 정보</h2>
                                <span>* 필수 입력</span>
                            </div>

                            <div className="form-grid">

                                <div className="form-field">
                                    <label htmlFor="place-name">
                                        장소 이름 *
                                    </label>
                                    <input
                                        id="place-name"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-category">
                                        카테고리
                                    </label>
                                    <select
                                        id="place-category"
                                        name="category"
                                        value={form.category}
                                        onChange={handleChange}
                                    >
                                        <option value="식당">식당</option>
                                        <option value="카페">카페</option>
                                        <option value="술집">술집</option>
                                    </select>
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-region">
                                        지역 *
                                    </label>
                                    <input
                                        id="place-region"
                                        name="region"
                                        value={form.region}
                                        onChange={handleChange}
                                        placeholder="예: 창원 성산구"
                                        required
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-address">
                                        상세 주소
                                    </label>
                                    <input
                                        id="place-address"
                                        name="address"
                                        value={form.address}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-menu">
                                        대표 메뉴
                                    </label>
                                    <input
                                        id="place-menu"
                                        name="menu"
                                        value={form.menu}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-price">
                                        가격 (원)
                                    </label>
                                    <input
                                        id="place-price"
                                        type="number"
                                        name="price"
                                        min="0"
                                        max="2147483647"
                                        step="1"
                                        value={form.price}
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>

                        </section>

                        {/* 방문 기록 */}

                        <section className="form-section">

                            <h2>방문 기록</h2>

                            <div className="form-grid">

                                <div className="form-field">
                                    <label htmlFor="place-rating">
                                        별점
                                    </label>
                                    <select
                                        id="place-rating"
                                        name="rating"
                                        value={form.rating}
                                        onChange={handleChange}
                                    >
                                        <option value="">미평가</option>

                                        {[1, 2, 3, 4, 5].map((rating) => (
                                            <option
                                                key={rating}
                                                value={rating}
                                            >
                                                {"★".repeat(rating)}
                                            </option>
                                        ))}

                                    </select>
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-visited-at">
                                        방문 날짜
                                    </label>
                                    <input
                                        id="place-visited-at"
                                        type="date"
                                        name="visited_at"
                                        value={form.visited_at}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-revisit">
                                        재방문 의사
                                    </label>
                                    <select
                                        id="place-revisit"
                                        name="revisit"
                                        value={form.revisit}
                                        onChange={handleChange}
                                    >
                                        <option value="">미정</option>
                                        <option value="true">있음</option>
                                        <option value="false">없음</option>
                                    </select>
                                </div>

                            </div>

                            <div className="form-checkbox-group">

                                <label className="checkbox-row">
                                    <input
                                        type="checkbox"
                                        name="is_visited"
                                        checked={form.is_visited}
                                        onChange={handleChange}
                                    />
                                    방문 완료
                                </label>

                                <label className="checkbox-row">
                                    <input
                                        type="checkbox"
                                        name="is_best"
                                        checked={form.is_best}
                                        onChange={handleChange}
                                    />
                                    나의 맛집
                                </label>

                                <label className="checkbox-row">
                                    <input
                                        type="checkbox"
                                        name="is_favorite"
                                        checked={form.is_favorite}
                                        onChange={handleChange}
                                    />
                                    찜 목록
                                </label>

                            </div>

                            <div className="form-field">
                                <label htmlFor="place-review">
                                    방문 후기
                                </label>
                                <textarea
                                    id="place-review"
                                    name="review"
                                    value={form.review}
                                    onChange={handleChange}
                                    rows={3}
                                />
                            </div>

                        </section>

                        {/* 지도 링크 */}

                        <section className="form-section">

                            <h2>지도 링크</h2>

                            <div className="form-grid form-grid--links">

                                <div className="form-field">
                                    <label htmlFor="place-naver">
                                        네이버 지도 링크
                                    </label>
                                    <input
                                        id="place-naver"
                                        type="url"
                                        name="naver_map_url"
                                        value={form.naver_map_url}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="form-field">
                                    <label htmlFor="place-kakao">
                                        카카오 지도 링크
                                    </label>
                                    <input
                                        id="place-kakao"
                                        type="url"
                                        name="kakao_map_url"
                                        value={form.kakao_map_url}
                                        onChange={handleChange}
                                    />
                                </div>

                            </div>

                        </section>

                    </div>

                </div>

            </fieldset>

            {/* 신규 등록 페이지 하단 저장 영역 */}

            {!isEdit && (
                <>
                    {error && (
                        <p className="form-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="primary-button form-submit"
                        disabled={saving}
                    >
                        {saving
                            ? '저장 중...'
                            : '장소 저장하기'}
                    </button>
                </>
            )}

        </form>
    )

    
}

export default PlaceForm