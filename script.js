// Navigation scroll effect
const navbar=document.getElementById('navbar');
const heroContent=document.querySelector('.hero-content');

window.addEventListener('scroll', ()=> {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }

        else {
            navbar.classList.remove('scrolled');
        }
    });

// Animate hero content on load
window.addEventListener('load', ()=> {

        // Trigger initial animations
        setTimeout(()=> {
                document.querySelectorAll('.skill-item').forEach(item=> {
                        const width=item.querySelector('.skill-progress').dataset.width;
                        item.querySelector('.skill-progress').style.width=width + '%';
                    });
            }

            , 300);
    });

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor=> {
        anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target=document.querySelector(this.getAttribute('href'));

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
            }
        });
});

// Animate skill bars on scroll
const skillObserver=new IntersectionObserver((entries)=> {
        entries.forEach(entry=> {
                if (entry.isIntersecting) {
                    const progress=entry.target.querySelector('.skill-progress');
                    const width=progress.dataset.width;
                    progress.style.width=width + '%';
                }
            });
    }

    , {
    threshold: 0.5
});

document.querySelectorAll('.skill-item').forEach(item=> {
        skillObserver.observe(item);
    });

// Animate project cards on scroll
const projectObserver=new IntersectionObserver((entries)=> {
        entries.forEach(entry=> {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState='running';
                }
            });
    }

    , {
    threshold: 0.2
});

document.querySelectorAll('.project-card').forEach(card=> {
        projectObserver.observe(card);
    });