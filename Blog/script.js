// Efecto de revelado al hacer scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.blog-post').forEach(post => {
    post.style.opacity = "0";
    post.style.transform = "translateY(30px)";
    post.style.transition = "all 0.6s ease-out";
    observer.observe(post);
});

console.log("Blog Project Loaded Successfully");