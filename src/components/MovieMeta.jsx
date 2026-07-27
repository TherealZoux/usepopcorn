export default function MovieMeta({imdbRating, userRating, runtime, children}){
    return (
       <span>
         {children} ⭐ {imdbRating} ⭐ {userRating} ⏳ {runtime}
        </span>
    )
}
