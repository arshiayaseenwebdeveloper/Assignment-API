

let show = document.getElementById('main')
const dataFetch = async ()=>{

const api = await fetch('https://jsonplaceholder.typicode.com/posts')
const data = await api.json()
return data
}

async function render() {
    
let data = await dataFetch()
show.innerHTML = ""
data.slice(0,10).forEach(item=>{
    show.innerHTML += `
    <div class="post">
    <h3>${item.title}</h3>
    <p>${item.body}</p>
    </div>`
})

} 

render()








