import { useState } from "react";




function App(){
const [search, setSearch] = useState("")
const [work, setWork] = useState([])
function Handlesearch(){
    setSearch("")
};

function Handleadd(){
    if (search.trim() === "" ) return;
    setWork([...work, search]);
    setSearch("")
};

function HandleDelete(item) {
  const task = work.filter((task) => task !== item);
  setWork(task);
};

return(
    <div>
    <input type="text"
    value={search}
    onChange={(e)=> setSearch(e.target.value)}
    placeholder="Add yor Work"
    />

    <button onClick={Handlesearch}>delete</button>
    <button onClick={Handleadd}>Add</button>
    <ul>
  {work.map((item) => (
    <li>
      {item}
      <button onClick={() => HandleDelete(item)}>Delete</button>
    </li>
  ))}
</ul>

    </div>
)

}

export default App;