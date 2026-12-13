import { Link, NavLink, useLocation } from 'react-router-dom'
import './Header.css'

function Header({ onLogout }) {

    const { pathname } = useLocation()

    const isPlaceDetail =
        pathname.startsWith('/places/') &&
        !/^\/places\/new\/?$/.test(pathname)

    return (
        <header className="header">

            <div className="header-inner">

                <Link to="/" className="logo">
                    후루룩짭짭맛좋은Home log
                </Link>

                <nav
                    className="navigation"
                    aria-label="주요 메뉴"
                >

                    <NavLink to="/" end>
                        <span className="nav-icon" aria-hidden="true">
                            ⌂
                        </span>
                        <span>홈</span>
                    </NavLink>

                    <NavLink
                        to="/places"
                        end
                        className={({ isActive }) =>
                            isActive || isPlaceDetail
                                ? "active"
                                : ""
                        }
                    >
                        <span className="nav-icon" aria-hidden="true">
                            ☰
                        </span>
                        <span>전체 장소</span>
                    </NavLink>

                    <NavLink to="/favorites">
                        <span className="nav-icon" aria-hidden="true">
                            ♡
                        </span>
                        <span>찜 목록</span>
                    </NavLink>

                    <NavLink
                        to="/places/new"
                        className="add-button"
                    >
                        <span className="nav-icon" aria-hidden="true">
                            +
                        </span>
                        <span>장소 등록</span>
                    </NavLink>

                </nav>

                <button
                    type="button"
                    className="logout-button"
                    onClick={onLogout}
                >
                    로그아웃
                </button>

            </div>

        </header>
    )
}

export default Header