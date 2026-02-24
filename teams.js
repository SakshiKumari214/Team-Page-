const directors = document.querySelectorAll('.director-container');

window.addEventListener('scroll', () => {
    directors.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;

        if(sectionTop < trigger){
            section.classList.add('show');
        }
    });
});