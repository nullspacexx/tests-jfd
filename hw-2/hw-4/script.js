// Script

document.addEventListener("DOMContentLoaded", () => {
    console.log("Готово!");
});

fetch("./resource.json")
    .then(response => response.json())
    .then(resource => {
        const freeResources = resource.filter(resource => resource.free === true);
        console.log(freeResources);
        const resourceNames = resource.map(resource => resource.title);
        console.log(resourceNames);
        const foundResource = resource.find(resource => resource.id === "css-grid");
        console.log(foundResource);
        const undfResource = resource.find(resource => resource.id === "undf");
        if(undfResource === undefined) {
            console.log("Ошибка: не удалось найти такой id");
        }else {
            console.log("id найден");
        }
        const htmlLength = resource.filter(htmlFilter => htmlFilter.category === "HTML").length;
        console.log(htmlLength);
        const cssLength = resource.filter(cssFilter => cssFilter.category === "CSS").length;
        console.log(cssLength);
        const jsLength = resource.filter(jsFilter => jsFilter.category === "JavaScript").length;
        console.log(jsLength);
        const reactLength = resource.filter(reactFilter => reactFilter.category === "React").length
        console.log(reactLength);
    })