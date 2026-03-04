// JS:
// =========================================================
// СТАРЫЙ КОД (НЕ УДАЛЯТЬ, ВДРУГ ПРИГОДИТСЯ!!!!)
// function test() {
// var a = "привет";
// console.log(a);
// alert("Зачем я это написал?");
// }
// ==========================================================
/**
* Используем событие DOMContentLoaded, чтобы гарантировать,
* что все HTML-теги уже превратились в DOM-узлы.
*/
document.addEventListener('DOMContentLoaded', () => {

const skills = ["HTML", "CSS", "JavaScript", "GitHub", "LocalStorage"];

const list = document.getElementById('skills-list');

if (list) {
renderSkills(skills, list);
}

});

function renderSkills(data, container) {
container.innerHTML = '';

data.forEach(skill => {
const li = document.createElement('li');
li.textContent = skill;
container.appendChild(li);
});
}
