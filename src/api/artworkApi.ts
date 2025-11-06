import axios from "axios";

const api=axios.create({
    baseURL: 'https://api.artic.edu/api/v1/artworks', // common part of your API
});

export const fetchArtWorks=async (page:number,limit:number)=>{
    try{
         const res=await api.get(`?page=${page}&limit=${limit}`)
         if(res.status===200){
            return res.data;
        }
    }catch(error){
        console.log(error);
        throw error;
    }
}