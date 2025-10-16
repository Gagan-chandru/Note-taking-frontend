import axios from "axios"
const backend_url = axios.create({
    baseURL:"http://localhost:4001/api/v1/noteapp/"
})
export default backend_url