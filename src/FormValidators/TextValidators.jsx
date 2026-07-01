import React from 'react'

export default function TextValidators(e) {

    let { value, name } = e.target
    switch (name) {
        case "name":
            if (!value || value.length === 0)
                return "Name is required"
            else if (value.length < 2 || value.length > 100)
                return "Name must be between 2 and 100 characters"
            else 
                return ""

        default:
            return ""

    }

}
