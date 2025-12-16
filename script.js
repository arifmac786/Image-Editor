const filters = {
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    constast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    exposure:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:200,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:200,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:20,
        unit:"%"
    },
    sepia:{
        value:0,
        min:0,
        max:20,
        unit:"%"
    },
    opacity:{
        value:0,
        min:0,
        max:20,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:20,
        unit:"%"
    }
}
const filterContainer = document.querySelector(".filters")

function createFilterElement(name,unit = "%",value,min,max){

    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type="range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    return div
}

  // ['brightness', 'constast', 'exposure', 'saturation', 'hueRotation', 'blur', 'grayscale', 'sepia', 'opacity', 'invert']
Object.keys(filters).forEach(filter => {
     const filterElement = createFilterElement(filter , filters[filter].unit , filters[filter].value , filters[filter].min,filters[filter].max)

    console.log(filterElement);

    filterContainer.appendChild(filterElement)
});
