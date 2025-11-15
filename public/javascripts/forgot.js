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
        document.getElementById('resetForm').addEventListener('submit', function(e) {
            
            const email = document.getElementById('email').value;
            const successMessage = document.getElementById('successMessage');
            
            // Simple validation
            if(email) {
                // In a real application, you would send this data to a server
                // Show success message
                successMessage.style.display = 'block';
                
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }
        });