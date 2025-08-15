const menu = document.getElementById("menu")
const btn = document.getElementById("btn")
const menuT = document.getElementById('menu__respont')
const listamenu = document.querySelectorAll(".menulist")


btn.addEventListener('click', function(){
if (menuT.style.width === '10%'){
    menuT.style.width = '40%'
listamenu.forEach(listamenu => {
    listamenu.style.opacity = "1"
})
} else {
    menuT.style.width = '10%'
    listamenu.forEach(listamenu => {
    listamenu.style.opacity = "0"
});
}
})