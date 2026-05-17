const API_BASE_URL = "http://localhost:5000"

export const getUserPosts = async (accessToken) => {
    try {
        const response = await fetch(`${API_BASE_URL}/bookkeeping`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            }
        })
        return response.json()
    } catch (error) {
        console.error("error getting user's posts: ", error)
        throw error
    }
}

export const userPost = async (accessToken, description, amount, type) => {
    try {
        const response = await fetch(`${API_BASE_URL}/bookkeeping`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                "description": description,
                "amount": amount,
                "type": type
            })
        })
        return response.json()
    } catch (error) {
        console.error("error getting user's posts: ", error)
        throw error
    }
}