import { useState } from "react";
import { sculptureList } from "./data";
import "./App.css";


function App() {

  const [index, setIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)
 

  function handleClick(){
    setIndex(index + 1)
  }
  
  function handleImageClick(){
    setShowMore(!showMore)
  }

  let sculpture = sculptureList[index];

  return (
    <>
      <button onClick={handleClick}>next</button>
      <h3>
        <i>{sculpture.name}</i> by {sculpture.artist}
      </h3>
      <h3>
        ({index + 1} of {sculptureList.length})
      </h3>

      <h2>Click on below image to see description</h2>
      <img 
        src={sculpture.url}
        alt={sculpture.alt}
        onClick={handleImageClick}
      /> 
      <br></br>
        {showMore && <p>{sculpture.description}</p>}

    </>
  );
}

export default App;