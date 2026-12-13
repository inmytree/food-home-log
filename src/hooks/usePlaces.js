import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function usePlaces() {

    const [places, setPlaces] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {

        let cancelled = false

        async function fetchPlaces() {

            try {
                const { data, error } = await supabase
                    .from('places')
                    .select('*')
                    .order('name', { ascending: true })

                if (error) throw error

                if (!cancelled) {
                    setPlaces(data ?? [])
                }

            } catch (error) {
                if (!cancelled) {
                    setError(error.message)
                }

            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        fetchPlaces()

        return () => {
            cancelled = true
        }

    }, [])

    return { places, setPlaces, loading, error }
}

export default usePlaces