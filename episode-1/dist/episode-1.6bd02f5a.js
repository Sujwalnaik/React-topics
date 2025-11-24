// const heading = React.createElement("h1", { id: "heading" }, "Hello Its react render");
// const subHeading = React.createElement("h3", { id: "subSection" }, "SubSection using react")
const container = React.createElement("div", {
    id: "firstContainer"
}, [
    React.createElement("h1", {
        id: "heading"
    }, "Hello Its react render"),
    React.createElement("h3", {
        id: "subSection"
    }, "SubSection using react")
]);
const containerSec = React.createElement("div", {
    id: "SecConteiner"
}, [
    React.createElement('h2', {}, "Cont3")
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render([
    container,
    containerSec
]);

//# sourceMappingURL=episode-1.6bd02f5a.js.map
