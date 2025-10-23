 // Language change function (placeholder)
         function changeLanguage(lang) {
    if (lang === 'en') {
      window.location.href = "index_en.html";
    } else if (lang === 'bn') {
      window.location.href = "index_bn.html";
    } else if (lang === 'jp') {
      window.location.href = "index_jp.html";
    }
  }
        // Form submission handling
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            // In a real application, you would send this data to a server
            // For this example, we'll just show an alert
            alert(`ধন্যবাদ ${name}! আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।`);
            
            // Reset form
            this.reset();
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Add animation to cards when they come into view
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);

        // Observe all cards
        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });

        // Get button element
const scrollBtn = document.getElementById("scrollBtn");

// When user scrolls down 300px from top, change icon to "up"
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up text-xl"></i>';
  } else {
    scrollBtn.innerHTML = '<i class="fas fa-arrow-down text-xl"></i>';
  }
});

// Add click functionality
scrollBtn.addEventListener("click", () => {
  if (window.scrollY > 300) {
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    // Scroll down to the next section (Destinations)
    const nextSection = document.querySelector("#destinations");
    nextSection.scrollIntoView({ behavior: "smooth" });
  }
});


 document.getElementById("discoverBtn").addEventListener("click", function() {
    // Replace the link below with your desired site
    window.open("../discover.html", "_blank");
});


