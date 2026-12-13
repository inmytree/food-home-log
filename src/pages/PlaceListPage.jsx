import { useState } from 'react'

import usePlaces from '../hooks/usePlaces'

import PlaceList from '../components/PlaceList'

import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import RegionFilter from '../components/RegionFilter'

import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function PlaceListPage() {

    const { places, loading, error } = usePlaces()

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("전체")
    const [region, setRegion] = useState("전체")

    // 새로 추가한 상태
    const [visitStatus, setVisitStatus] = useState("전체")
    const [sortBy, setSortBy] = useState("latest")
    const [page, setPage] = useState(1)

    // 나의 맛집 필터 상태
    const [onlyBest, setOnlyBest] = useState(false)

    const pageSize = 12

    // 지역 목록 생성
    const regions = [...new Set(
        places.map((place) => place.region)
    )].sort((a, b) => a.localeCompare(b, 'ko'))

    // 검색 및 필터링
    const filteredPlaces = places.filter((place) => {

        const matchesBest = !onlyBest || place.is_best

        const matchesSearch = place.name
            .toLowerCase()
            .includes(search.trim().toLowerCase())

        const matchesCategory =
            category === "전체" || place.category === category

        const matchesRegion =
            region === "전체" || place.region === region

        const matchesVisit =
            visitStatus === "전체" ||
            place.is_visited === (visitStatus === "visited")

        return (
            matchesSearch 
            && matchesCategory 
            && matchesRegion 
            && matchesVisit 
            && matchesBest
        )

        
    })


    // 데이터 정렬
    const sortedPlaces = [...filteredPlaces].sort((a, b) => {

        if (sortBy === "rating") {
            return (b.rating ?? -1) - (a.rating ?? -1)
        }

        if (sortBy === "name") {
            return a.name.localeCompare(b.name, 'ko')
        }

        return new Date(b.created_at) - new Date(a.created_at)
    })

    // 페이지네이션
    const totalPages = Math.max(
        1,
        Math.ceil(sortedPlaces.length / pageSize)
    )

    const currentPage = Math.min(page, totalPages)

    const startIndex = (currentPage - 1) * pageSize

    const paginatedPlaces = sortedPlaces.slice(
        startIndex,
        startIndex + pageSize
    )

    // 필터 초기화
    function resetFilters() {
        setSearch("")
        setCategory("전체")
        setRegion("전체")
        setVisitStatus("전체")
        setSortBy("latest")
        setOnlyBest(false)
        setPage(1)
    }

    if (loading) return <Loading />

    if (error) return <ErrorState message={error} />

    return (
        <main>

            <h1>전체 장소</h1>

            <SearchBar
                value={search}
                onChange={(value) => {
                    setSearch(value)
                    setPage(1)
                }}
            />

            <div className="filter-row">

                <CategoryFilter
                    selected={category}
                    onChange={(value) => {
                        setCategory(value)
                        setPage(1)
                    }}
                />

                <RegionFilter
                    regions={regions}
                    selected={region}
                    onChange={(value) => {
                        setRegion(value)
                        setPage(1)
                    }}
                />

            </div>

            <div className="filter-row">

                <select
                    className="region-filter"
                    value={visitStatus}
                    onChange={(event) => {
                        setVisitStatus(event.target.value)
                        setPage(1)
                    }}
                >
                    <option value="전체">전체 방문 상태</option>
                    <option value="visited">방문 완료</option>
                    <option value="unvisited">가고 싶어요</option>
                </select>

                <select
                    className="region-filter"
                    value={sortBy}
                    onChange={(event) => {
                        setSortBy(event.target.value)
                        setPage(1)
                    }}
                >
                    <option value="latest">최신 등록순</option>
                    <option value="rating">별점 높은순</option>
                    <option value="name">이름순</option>
                </select>

                <label className="best-filter">
                    <input
                        type="checkbox"
                        checked={onlyBest}
                        onChange={(event) => {
                            setOnlyBest(event.target.checked)
                            setPage(1)
                        }}
                    />
                    나의 맛집만 보기
                </label>

            </div>

            <div className="result-header">

                <p>총 {filteredPlaces.length}개의 장소</p>

                <button
                    className="reset-button"
                    onClick={resetFilters}
                >
                    필터 초기화
                </button>

            </div>

            <PlaceList
                places={paginatedPlaces}
                startIndex={startIndex}
                emptyTitle="검색 결과가 없습니다."
                emptyMessage="검색 조건을 변경해 보세요."
            />

            {paginatedPlaces.length > 0 && (
                <div className="pagination">

                    <button
                        disabled={currentPage === 1}
                        onClick={() => setPage(currentPage - 1)}
                    >
                        ← 이전
                    </button>

                    <span>
                        {currentPage} / {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setPage(currentPage + 1)}
                    >
                        다음 →
                    </button>

                </div>
            )}

        </main>
    )
}

export default PlaceListPage