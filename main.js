const btn = document.querySelector('.btn');
const del = document.querySelector('.del');
btn.addEventListener('click', clickBtn);
const p = document.querySelector('#p');
function clickBtn() {
    return (p.textContent = `Привет, игрок`);
}
clickBtn();

del.addEventListener('click', removeP);
function removeP() {
    return (p.textContent = ``);
}
