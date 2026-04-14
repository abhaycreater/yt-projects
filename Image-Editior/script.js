let filters = {
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    Sturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    HueRotation:{
        value: 0,
        min: 0,
        max: 360,
        unit: 'deg'
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: 'px'
    },
    GrayScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: '%'
    },
    Invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    }
}
const filterContainer = document.querySelector('.filters')

const imageCanvas = document.querySelector("#image-canvas")

const imageInput = document.querySelector("#image-input")

const canvasCtx = imageCanvas.getContext('2d')

const resetBtn = document.querySelector("#reset-btn")

const downloadBtn = document.querySelector('#download-btn')

const presetContainer = document.querySelector('.presets')

let file = null;
let image = null;

function createFilterElement(name , unit='%' , value, min , max){
    const div = document.createElement('div')
    div.classList.add('filter')

    const input = document.createElement('input')
     input.type = 'range'
     input.min = min
     input.max = max
     input.value = value
     input.id = name

    const p = document.createElement('p')
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener('input',(e)=>{
        filters[name].value = input.value;
        appplyFilters()
    })

    return div
}

function createFilters(){
    Object.keys(filters).forEach(key =>{
    const filtersElement = createFilterElement(key , filters[key].unit , filters[key].value , filters[key].min , filters[key].max)

    filterContainer.appendChild(filtersElement)
})
}
createFilters()

imageInput.addEventListener('change' , (event)=>{
    file = event.target.files[0];
    const imagePlaceholder = document.querySelector('.placeholder')
    imageCanvas.style.display = 'block'
    imagePlaceholder.style.display = "none";

    const img = new Image;
    img.src = URL.createObjectURL(file)
    img.onload = ()=>{
        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img , 0 ,0)
    }
})

function appplyFilters(){
    canvasCtx.clearRect(0,0, imageCanvas.width , imageCanvas.height)
    canvasCtx.filter = `
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Sturation.value}${filters.Sturation.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.GrayScale.value}${filters.GrayScale.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    invert(${filters.Invert.value}${filters.Invert.unit})`

    canvasCtx.drawImage(image , 0 , 0)
}

resetBtn.addEventListener("click" , ()=>{
    filters = {
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    Sturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: '%'
    },
    HueRotation:{
        value: 0,
        min: 0,
        max: 360,
        unit: 'deg'
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: 'px'
    },
    GrayScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: '%'
    },
    Invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: '%'
    }
}
appplyFilters()
filterContainer.innerHTML = ''
createFilters()
})

downloadBtn.addEventListener("click" , ()=>{
    const  link = document.createElement('a')
    link.download = 'edit-image.png'
    link.href =  imageCanvas.toDataURL()
    link.click()
})

let filterPresets = {
    Normal: {
        Brightness: 100,
        Contrast: 100,
        Sturation: 100,
        HueRotation: 0,
        Blur: 0,
        GrayScale: 0,
        Sepia: 0,
        Opacity: 100,
        Invert: 0
    },

    Vintage: {
        Brightness: 110,
        Contrast: 120,
        Sturation: 90,
        HueRotation: 10,
        Sepia: 40,
        GrayScale: 10,
        Blur: 1
    },

    Drama: {
        Brightness: 95,
        Contrast: 160,
        Sturation: 130,
        HueRotation: 0,
        Blur: 0,
        GrayScale: 0
    },

    OldSchool: {
        Brightness: 105,
        Contrast: 110,
        Sturation: 80,
        HueRotation: -10,
        Sepia: 60,
        GrayScale: 20,
        Blur: 2
    },

    Cool: {
        Brightness: 100,
        Contrast: 110,
        Sturation: 120,
        HueRotation: 200,
        Sepia: 0,
        GrayScale: 0
    },

    Warm: {
        Brightness: 105,
        Contrast: 115,
        Sturation: 125,
        HueRotation: 20,
        Sepia: 20
    },

    BlackWhite: {
        Brightness: 100,
        Contrast: 130,
        Sturation: 0,
        GrayScale: 100,
        Sepia: 0
    },

    Cinematic: {
        Brightness: 95,
        Contrast: 140,
        Sturation: 110,
        HueRotation: 5,
        Blur: 1,
        Opacity: 95
    },

    Fade: {
        Brightness: 110,
        Contrast: 80,
        Sturation: 90,
        Opacity: 90
    }
};

Object.keys(filterPresets).forEach(presetName =>{
    const presetButton = document.createElement('button')
    presetButton.classList.add('btn')
    presetButton.innerText = presetName
    presetContainer.appendChild(presetButton)

    presetButton.addEventListener("click" , ()=>{
        const preset = filterPresets[presetName]

        Object.keys(preset).forEach(filterName=>{
            filters[filterName].value = preset[filterName]
            appplyFilters()
            filterContainer.innerHTML = ''
            createFilters()
        })
    })
})