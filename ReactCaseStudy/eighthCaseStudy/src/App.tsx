import { useCallback, useState } from 'react'

import TagInput from '../src/components/TagInput';
import TagList from '../src/components/TagList';


function App() {

  const [tags, setTags] = useState(["React", "Video", "Analytics"]);
  const [filter,setFilter] = useState("");
  const [counter,setCounter] = useState(0);

  const handleAddtag = useCallback((newTag:string)=>{

      setTags(prev => [...prev,newTag]);
  },[]);

  return (
    <>
  <h2>Tags</h2>

    <input
    placeholder='filter tags'
    onChange={e=>setFilter(e.target.value)}
    />

    <TagInput onAddTag={handleAddtag}/>
    <TagList tags={tags} filter={filter}/>


    <button onClick={() => setCounter(c=>c+1)}>
      unrelated high calucation -{counter}
    </button>


    </>
  )
}

export default App
