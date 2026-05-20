const axios = require("axios")

const BASE_URL = "https://alfa-leetcode-api.onrender.com"

const getProfile = async (username) => {

    const response = await axios.get(
        `${BASE_URL}/${username}`
    )
    return response.data
}

const getSolved = async (username) => {

    const response = await axios.get(
        `${BASE_URL}/${username}/solved`
    )

    return response.data
}

module.exports = {
    getProfile,
    getSolved
}