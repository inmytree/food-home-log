// CSS 스타일 가져오기
import './App.css' ;

// React Router에서 라우팅에 필요한 컴포넌트 가져오기
import { Routes, Route } from 'react-router-dom';

// 각 페이지 컴포넌트 가져오기
import HomePage from './pages/HomePage'
import PlaceListPage from './pages/PlaceListPage'
import PlaceDetailPage from './pages/PlaceDetailPage'
import PlaceCreatePage from './pages/PlaceCreatePage'
import PlaceEditPage from './pages/PlaceEditPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'

import Header from './components/Header'

// 사용자 인증 상태를 확인하는 커스텀 훅 가져오기
import useAuth from './hooks/useAuth'
import LoginPage from './pages/LoginPage'
import Loading from './components/Loading'
import { supabase } from './lib/supabase'

// 전체 앱을 구성하는 최상위 컴포넌트
function App() {

  const { session, loading } = useAuth()

  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) alert(error.message)
  }

if (loading) {
    return <Loading message="로그인 상태 확인 중..." />
}

if (!session) {
    return <LoginPage />
}

  return (
    <div className="app-shell">
      <Header onLogout={handleLogout} />
    
      <Routes>
        {/* 홈 화면 */}
        <Route path="/" element={<HomePage />} />

        {/* 전체 장소 목록 */}
        <Route path="/places" element={<PlaceListPage />} />

        {/* 장소 상세 정보 */}
        <Route path="/places/:id" element={<PlaceDetailPage />} />

        {/* 새로운 장소 등록 */}
        <Route path="/places/new" element={<PlaceCreatePage />} />

        {/* 기존 장소 정보 수정 */}
        <Route path="/places/:id/edit" element={<PlaceEditPage />} />

        {/* 즐겨찾기 */}
        <Route path="/favorites" element={<FavoritesPage />} />

        {/* 일치하는 경로가 없을 경우 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </div>
  )
}

// 다른 파일에서 App 컴포넌트를 사용할 수 있도록 내보내기
export default App