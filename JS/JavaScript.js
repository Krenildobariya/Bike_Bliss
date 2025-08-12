 const mobileMenu = document.getElementById('mobile-menu');
        const navLinks = document.querySelector('.nav-links');

        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });


        document.querySelectorAll('.accordion-question').forEach(item => {
            item.addEventListener('click', event => {
                const answer = item.nextElementSibling; // Get the answer div
                const icon = item.querySelector('.accordion-icon'); // Get the icon

                // Toggle 'active' class on the question to rotate icon
                item.classList.toggle('active');

                // Toggle 'active' class on the answer for animation
                answer.classList.toggle('active');

                // Adjust max-height for smooth transition
                if (answer.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + "px"; // Set max-height to content height
                } else {
                    answer.style.maxHeight = "0"; // Collapse
                }
            });
        });