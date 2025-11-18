import React from "react";
import { useStore } from "./store";   

const App = () => {
  const {inc,count,dec}=useStore()

  return (
    <>
      <button onClick={inc}>+</button>
      <h2>{count}</h2>
      <button onClick={dec}>-</button>
    </>
  );
};

export default App;







