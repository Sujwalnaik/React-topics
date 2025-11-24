import React from "react";
import ReactDOM from "react-dom/client"

// const heading = React.createElement("h1", { id: "heading" }, "Hello Its react render");
// const subHeading = React.createElement("h3", { id: "subSection" }, "SubSection using react")
const container = React.createElement("div", { id: "firstContainer", key: "1" },
    [React.createElement("h1", { id: "heading", key: "2" }, "Hello Its react render")
        , React.createElement("h3", { id: "subSection", key: "3" }, "SubSection using react")]);




const containerSec = React.createElement("div", { id: "SecConteiner", key: "4" }, [React.createElement('h2', { key: "6  " }, "Cont3")])




const root = ReactDOM.createRoot(document.getElementById("root"));


root.render([container, containerSec]);



