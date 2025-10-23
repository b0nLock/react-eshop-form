import axios from "axios"

export const fetchData = async (obj) => {
    const response = await axios.post('https://jsonplaceholder.typicode.com/users', obj)
    const data = response.data;
    return JSON.stringify(data)
}