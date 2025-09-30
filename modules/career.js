const container = document.getElementById('career_container');

const card = [
    {field: 'Software Developer'},
    {field: 'Cloud Engineer'},
    {field: 'Data Analyst'},
    {field: 'System Administrator'},
    {field: 'IT Specialist'},
    {field: 'Network Engineer'},
    {field: 'IT Professor'},
    {field: 'System Architecture'},
    {field: 'Full Stack Developer'},
    {field: 'UI/UX Designer'}

];

card.forEach(cards =>{
    const c = document.createElement('div');
    c.className = "career-cards";

    c.innerHTML = `<div>${cards.field}</div>`;
    container.appendChild(c)
})


function revealOnScroll(){
    const boxes = document.querySelectorAll('.career-cards');
    boxes.forEach(box =>{
        const boxTop = box.getBoundingClientRect().top;

        const triggerPoint = window.innerHeight - 100;

        if(boxTop < triggerPoint){
            box.classList.add('show');
        }else{
            box.classList.remove('show');
        }
    })

}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();