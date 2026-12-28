import crypto from "crypto"
const generateOTP = () => {
    return crypto.randomInt(10000, 100000).toString()
}
export { generateOTP }