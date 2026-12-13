import { supabase } from './supabase'

const imageTypes = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp'
}

export function validateImage(file) {

    if (!imageTypes[file.type]) {
        throw new Error("JPG, PNG, WEBP 파일만 등록할 수 있습니다.")
    }

    if (file.size > 5 * 1024 * 1024) {
        throw new Error("사진은 최대 5MB까지 등록할 수 있습니다.")
    }
}

export async function uploadPlaceImage(file) {

    validateImage(file)

    const extension = imageTypes[file.type]

    const fileName = `${crypto.randomUUID()}.${extension}`

    const path = `photos/${fileName}`

    const { data, error } = await supabase.storage
        .from('place-images')
        .upload(path, file, {
            contentType: file.type,
            upsert: false
        })

    if (error) throw error

    return data.path
}

// 사용하지 않는 장소 사진 삭제
export async function removeUnusedPlaceImage(path) {

    if (
        !path ||
        !/^photos\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$/i.test(path)
    ) {
        return false
    }

    try {

        // 다른 장소에서 사진을 사용 중인지 확인
        const { data: references, error: checkError } =
            await supabase
                .from('places')
                .select('id')
                .eq('image_url', path)
                .limit(1)

        if (checkError) throw checkError

        // 사용 중인 사진이면 삭제하지 않음
        if (references.length > 0) {
            return false
        }

        // Storage에서 사진 삭제
        const { data, error } = await supabase.storage
            .from('place-images')
            .remove([path])

        if (error) throw error

        return Boolean(data?.length)

    } catch (error) {

        console.warn(
            "이미지 정리 실패:",
            error.message
        )

        return false
    }
}