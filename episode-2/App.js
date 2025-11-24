// const element = document.createElement("h1")

// element.innerHTML = "hello react bundler";


// const root = document.getElementById('root')
// root.appendChild(element);

import React from "react"
import ReactDOM from "react-dom/client"


const heading = React.createElement("h1", { id: "heading", key: "ele0" }, "Hello this is react");
const head2 = React.createElement("h1", { key: "ele1" }, "Helloo its sibling")
const head3 = React.createElement("h1", { key: "ele2" }, "hryy its sibling 3")


const reactdom = ReactDOM.createRoot(document.getElementById('root'));
const jsx = <h1>JSX syntax in react</h1>

reactdom.render(jsx);








