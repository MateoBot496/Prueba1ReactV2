import { useQuery } from "@tanstack/react-query";

export default function useGetData(){
    const { isPending, error, data } = useQuery({
        queryKey: ['repoData'],
        queryFn: () =>
        fetch('https://thesimpsonsapi.com/api/characters').then((res) =>
            res.json(),
            ),
        })
        
    return { isPending, error, data }
}
    

