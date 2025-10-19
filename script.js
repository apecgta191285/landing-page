// ---- script.js ----

document.addEventListener('DOMContentLoaded', () => {
    
    const navbar = document.getElementById('navbar');
    
    
    window.addEventListener('scroll', () => {
        
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled'); 
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    const navLinks = document.querySelectorAll('#navbar ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.getAttribute('href'); 
            const targetElement = document.querySelector(targetId);
            
            
            window.scrollTo({
                top: targetElement.offsetTop - navbar.offsetHeight,
                behavior: 'smooth'
            });
        });
    });



    const packageList = document.getElementById('package-list');


    fetch('https://jsonplaceholder.typicode.com/photos?_limit=3')
        .then(response => response.json()) 
        .then(packages => {

            packages.forEach(pkg => {

                const packageCard = document.createElement('div');
                packageCard.className = 'package-card';
                

                packageCard.innerHTML = `
                    <img src="${pkg.thumbnailUrl}" alt="${pkg.title}">
                    <div class="package-card-content">
                        <h3>${pkg.title.substring(0, 20)}...</h3>
                        <p>ทัวร์สุดพิเศษที่จะพาคุณไปสัมผัส... (คำอธิบายจำลอง)</p>
                        <div class="price">฿ 3,500</div>
                    </div>
                `;
                

                packageList.appendChild(packageCard);
            });
        })
        .catch(error => {

            console.error('Error fetching packages:', error);
            packageList.innerHTML = '<p>ขออภัย, ไม่สามารถโหลดแพ็กเกจได้ในขณะนี้</p>';
        });
});