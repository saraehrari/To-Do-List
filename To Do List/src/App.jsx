import { useState } from "react";




function App(){
const [search, setSearch] = useState("")


return(
    <input type="text"
    value={search}
    onChange={(e)=> setSearch(e.target.value)}
    placeholder="Add yor Work"
    />
)

}

export default App;