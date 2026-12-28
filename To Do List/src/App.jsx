import { useState } from "react";




function App(){
const [search, setSearch] = useState("")
const [work, setWork] = useState([
    'Exericise',
    'Study React',
    'Paractcing English'
])
function Handlesearch(){
    setSearch("")
};

function Handleadd(){
    if (search.trim() === "" ) return;
    setWork([...work, search]);
    setSearch("")
};

return(
    <div>
    <input type="text"
    value={search}
    onChange={(e)=> setSearch(e.target.value)}
    placeholder="Add yor Work"
    />

    <button onClick={Handlesearch}>Search</button>


    </div>
)

}

export default App;