        // Create floating leaves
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

        // Animate progress bars
        document.addEventListener('DOMContentLoaded', function() {
            const progressBars = document.querySelectorAll('.progress-fill');
            
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = `${width}%`;
                }, 300);
            });
        });

        // Add interaction to badges
        const badges = document.querySelectorAll('.badge');
        badges.forEach(badge => {
            badge.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        });