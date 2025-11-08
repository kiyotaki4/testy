// https://dog.ceo/api/breeds/image/random

const eblan = document.querySelector('.eblan')
const eblan_button = document.querySelector('.eblan_button')
const array = []
const n = 20
eblan_button.addEventListener('click',async()=>{
     eblan.innerHTML = ''
    await Fetching()
    // eblan.textContent = ''
})

async function Fetching(){
const loader = document.createElement('div')
loader.textContent = 'Загрузка...'
loader.classList.add('loader')
eblan.appendChild(loader)

for(let i = 0 ;i<n;i++){
    const res = await fetch('https://dog.ceo/api/breeds/image/random')
    const data = await res.json()
    const img = document.createElement('img')
    img.classList.add('eblan_img')
    img.src= data.message
    eblan.appendChild(img)
}
loader.textContent = 'Успешно!'

}
