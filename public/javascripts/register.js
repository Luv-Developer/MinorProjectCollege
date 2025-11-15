 
        const natureElements = document.getElementById('natureElements');
        const leafCount = 15;
        
        for (let i = 0; i < leafCount; i++) {
            const leaf = document.createElement('div');
            leaf.classList.add('leaf');
            
            // Random properties for each leaf
            const size = Math.random() * 20 + 15;
            const left = Math.random() * 100;
            const animationDuration = Math.random() * 20 + 15;
            const animationDelay = Math.random() * 5;
            
            leaf.style.width = `${size}px`;
            leaf.style.height = `${size}px`;
            leaf.style.left = `${left}%`;
            leaf.style.animationDuration = `${animationDuration}s`;
            leaf.style.animationDelay = `${animationDelay}s`;
            
            natureElements.appendChild(leaf);
        }

        // Form submission
        document.getElementById('registerForm').addEventListener('submit', function(e) {
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation
            if(username && email && password) {
            }
        });