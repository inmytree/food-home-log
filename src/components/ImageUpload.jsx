import { useState } from 'react'
import PlaceImage from './PlaceImage'
import { validateImage } from '../lib/placeImages'

function ImageUpload({ file, onChange, existingPath }) {

    const [error, setError] = useState("")

    function handleFileChange(event) {

        const selectedFile = event.target.files[0]

        if (!selectedFile) return

        try {
            validateImage(selectedFile)

            setError("")
            onChange(selectedFile)

        } catch (error) {
            setError(error.message)
            event.target.value = ""
            onChange(null)
        }
    }

    return (
        <div className="image-upload">

            <PlaceImage
                file={file}
                path={existingPath}
                alt="업로드 미리보기"
            />

            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
            />

            <p>JPG, PNG, WEBP / 최대 5MB</p>

            {error && (
                <p className="form-error">{error}</p>
            )}

        </div>
    )
}

export default ImageUpload