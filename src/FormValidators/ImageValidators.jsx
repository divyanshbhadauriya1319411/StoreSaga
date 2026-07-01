import React from 'react'

export default function ImageValidators(e) {
    if (e.target.files.length === 1) {
        let image = e.target.files[0]
        if (![image.type === "image/jpeg" || image.type === "image/png" || image.type === "image/jpg"]) {
            return "Invalid image type. Please upload a JPEG, PNG, or JPG file."
        }
        else if (image.size > 1048576) {
            return "Image size exceeds the limit of 1MB."
        }

    } else {
        return "Please select an image."
    }

}
