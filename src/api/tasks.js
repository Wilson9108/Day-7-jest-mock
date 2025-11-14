import axiosClient from "./axiosClient"

let backendurl=import.meta.env.VITE_BACKEND_URL

    export async function fetchTasks() {
        try {
            let response = await axiosClient.get(`/api/user`)
            return response.data
        } catch (e) {
            console.log(e.message)
        }
    }


    export async function createTask(body){
        try{
            let response = await axiosClient.post('api/user/create',body)
        }catch(e){
            console.log(e.message)
        }
    }