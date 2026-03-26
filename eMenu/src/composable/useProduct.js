import supabase from '@/services/supabase'

export function useProduct(){

    async function getProduct(){
        const { data, error } = await supabase
            .from("Product")
            .select("*")

        if(error){
            console.log(error)
            return []
        }

        return data
    }

    return {
        getProduct
    }
}

export default useProduct