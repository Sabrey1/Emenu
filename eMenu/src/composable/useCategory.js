import supabase from '@/services/supabase'

export function useCategory(){

    async function getCategory(){
        const { data, error } = await supabase
            .from("Category")
            .select("*")

        if(error){
            console.log(error)
            return []
        }

        return data
    }

    return {
        getCategory
    }
}

export default useCategory