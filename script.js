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
const imageCanvas = document.querySelector('#image-canvas')
const imageInput = document.querySelector('#image-input')
const canvasCtx = imageCanvas.getContext("2d")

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

imageInput.addEventListener("change",(e)=>{
    console.log("gg",e);
    const file = e.target.files[0]
    console.log(file);
    const imagePlaceHolder = document.querySelector(".placeholder-image")
    imagePlaceHolder.style.display = "none";

    const img =  new Image()
    img.src = URL.createObjectURL(file)
    img.onload = ()=>{
        imageCanvas.width=img.width
        imageCanvas.height=img.height
       canvasCtx.drawImage(img,0,0)
    }
    
    
})
