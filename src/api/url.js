import axios from "axios"
const backend_url = axios.create({
    baseURL:"https://note-taking-backend-iota.vercel.app/api/v1/noteapp/"
})
export default backend_url