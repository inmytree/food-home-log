import { Link } from 'react-router-dom'
import usePlaces from '../hooks/usePlaces'
import PlaceList from '../components/PlaceList'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'

function HomePage() {
  const { places, loading, error } = usePlaces()

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} />

  const visitedCount = places.filter(
    place => place.is_visited
  ).length

  const favoriteCount = places.filter(
    place => place.is_favorite
  ).length

  const stats = [
    { label: '전체 장소', value: places.length },
    { label: '방문 완료', value: visitedCount },
    { label: '가고 싶어요', value: places.length - visitedCount },
    { label: '찜 목록', value: favoriteCount }
  ]

  const recentPlaces = [...places]
    .sort((a, b) =>
      new Date(b.created_at) - new Date(a.created_at)
    )
    .slice(0, 6)

  return (
    <main className="home-page">

      <section className="home-banner">
        <h1>후루룩짭짭맛좋은Home log</h1>
        <p>나만의 맛집 기록장</p>
      </section>

      <div className="home-layout">

        <aside className="home-sidebar">
          <h2>나의 기록</h2>

          <dl className="home-stats">
            {stats.map(stat => (
              <div className="home-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <Link
            to="/places/new"
            className="home-write-button"
          >
            + 새 기록 작성
          </Link>
        </aside>

        <section className="home-content">

          <div className="section-heading">
            <h2>최근 기록</h2>
            <Link to="/places">전체 보기 →</Link>
          </div>

          <PlaceList places={recentPlaces} />

        </section>

      </div>
    </main>
  )
}

export default HomePage