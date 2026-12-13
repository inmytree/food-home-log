import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function useAuth() {

    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        const { data } = supabase.auth
            .onAuthStateChange((event, session) => {

                setSession(session)
                setLoading(false)
            })

        return () => {
            data.subscription.unsubscribe()
        }

    }, [])

    return { session, loading }
}

export default useAuth

 
// onAuthStateChange() : 초기 로그인 상태, 로그인, 로그아웃 등 인증 상태 변화 감지
// unsubscribe() : 컴포넌트가 사라질 때 이벤트 구독 해제
// session : 현재 로그인 세션 정보 