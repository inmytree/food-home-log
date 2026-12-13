import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function PlaceImage({ path, file, alt = "장소 사진" }) {

    const [result, setResult] = useState(null)

    const source = file ?? path

    useEffect(() => {

        let cancelled = false
        let objectUrl = null

        async function loadImage() {

            if (!source) return

            try {
                let image = file

                if (!image) {
                    const { data, error } = await supabase.storage
                        .from('place-images')
                        .download(path)

                    if (error) throw error

                    image = data
                }

                if (cancelled) return

                objectUrl = URL.createObjectURL(image)

                setResult({
                    source,
                    url: objectUrl
                })

            } catch (error) {
                if (!cancelled) {
                    setResult({
                        source,
                        error: error.message
                    })
                }
            }
        }

        loadImage()

        return () => {
            cancelled = true

            if (objectUrl) {
                URL.revokeObjectURL(objectUrl)
            }
        }

    }, [source, file, path])

    if (!source) {
        return (
            <div className="image-placeholder">
                🍽️ 사진 미등록
            </div>
        )
    }

    if (result?.source !== source) {
        return <div className="image-placeholder">사진 로딩 중...</div>
    }

    if (result.error) {
        return <div className="image-placeholder">사진을 불러오지 못했습니다.</div>
    }

    return (
        <img
            className="place-image"
            src={result.url}
            alt={alt}
        />
    )
}

export default PlaceImage