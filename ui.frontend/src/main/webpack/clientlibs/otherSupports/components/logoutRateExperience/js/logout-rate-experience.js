let stars = document.querySelectorAll('.rating-star');
stars.forEach((star) => {
    star.addEventListener('click', () => {
        stars.forEach((v) => {
            v.classList.remove('active');
        });

        if (star.id === 'star1') {
            document.getElementById('star1').classList.add('active');
        } else if (star.id === 'star2') {
            document.getElementById('star1').classList.add('active');
            document.getElementById('star2').classList.add('active');
        } else if (star.id === 'star3') {
            document.getElementById('star1').classList.add('active');
            document.getElementById('star2').classList.add('active');
            document.getElementById('star3').classList.add('active');
        } else if (star.id === 'star4') {
            document.getElementById('star1').classList.add('active');
            document.getElementById('star2').classList.add('active');
            document.getElementById('star3').classList.add('active');
            document.getElementById('star4').classList.add('active');
        } else if (star.id === 'star5') {
            document.getElementById('star1').classList.add('active');
            document.getElementById('star2').classList.add('active');
            document.getElementById('star3').classList.add('active');
            document.getElementById('star4').classList.add('active');
            document.getElementById('star5').classList.add('active');
        }
    });
});