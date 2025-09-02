import { useState } from "react"

function Searchbar(){
    const [searchText,setSearchText]=useState("")
    return(
        <>
            <input type="text" placeholder="Search for Movies, events, plays, sports"
            onChange={e => setSearchText(e.target.value)}></input>
        </>
    )
}
export default Searchbar