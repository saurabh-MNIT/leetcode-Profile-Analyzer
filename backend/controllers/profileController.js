const { getProfile, getSolved } = require("../services/leetcodeService")

const getUserProfile = async (req, res) => {

    try {

        const username = req.params.username
        const profile = await getProfile(username)
        const solved = await getSolved(username)

        res.json({
            profile, solved
        })

    } catch (err) {

        res.status(404).json({
            error: "Invalid Username"
        })

    }

}

module.exports = {
    getUserProfile
}