document.addEventListener("DOMContentLoaded", () => {
    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  
    // Scroll-triggered fade-in animations
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px"
    };
  
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("appear");
        observer.unobserve(entry.target);
      });
    }, appearOptions);
  
    faders.forEach(fader => {
      appearOnScroll.observe(fader);
    });
  
    
    // Dynamic Generation of Work Experience Section
    const workExperienceSection = document.getElementById('experience');
    const workExperienceGrid = workExperienceSection.querySelector('.max-w-4xl');
  
    jobs.forEach(job => {
      const card = document.createElement('div');
      card.classList.add('bg-white', 'shadow', 'rounded-lg', 'p-6');
  
      const title = document.createElement('h4');
      title.classList.add('text-xl', 'font-semibold');
      title.innerHTML = `${job.role} <span class="text-primary">@ ${job.org}</span>`;
      card.appendChild(title);
  
      const duration = document.createElement('span');
      duration.classList.add('text-sm', 'text-gray-500');
      duration.textContent = job.time;
      card.appendChild(duration);
  
      const description = document.createElement('p');
      description.classList.add('mt-2');
      description.textContent = job.detail;
      card.appendChild(description);
  
      workExperienceGrid.appendChild(card);
    });
    document.addEventListener("DOMContentLoaded", () => {
        // Smooth scroll for anchor links (for consistency with other sections)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          });
        });
      
        // Fade-in effect on the Achievements section when it comes into view
        const achievementsSection = document.querySelector('#achievements');
        const appearOptions = {
          threshold: 0.1
        };
      
        const observer = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('appear');
              observer.unobserve(entry.target);
            }
          });
        }, appearOptions);
      
        if (achievementsSection) {
          observer.observe(achievementsSection);
        }
      
        // Adding fade-in effects to each achievement item individually
        const achievementItems = document.querySelectorAll('.fade-item');
        achievementItems.forEach((item, index) => {
          item.style.animationDelay = `${index * 0.3}s`; // Add delay for each item to fade in
        });
      });
      
      
  
    // Basic Contact Form Validation
    const form = document.querySelector(".contact-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        const inputs = form.querySelectorAll("input, textarea");
        let valid = true;
        inputs.forEach(input => {
          if (!input.value.trim()) {
            valid = false;
            input.style.border = "2px solid #ef4444";
          } else {
            input.style.border = "none";
          }
        });
  
        if (!valid) {
          e.preventDefault();
          alert("Please fill out all fields before submitting.");
        }
      });
    }
  });
  // Intersection Observer for dynamically loading sections when in viewport
const sections = document.querySelectorAll('.section');  // Select all sections

const options = {
  root: null, // Use the viewport as the root
  rootMargin: '0px', // No margin
  threshold: 0.1 // Trigger when 10% of the section is visible
};

// Callback function to be triggered when the section is in the viewport
const callback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible'); // Add the class to make the section visible
      observer.unobserve(entry.target); // Stop observing the section after it appears
    }
  });
};

const observer = new IntersectionObserver(callback, options);

// Observe each section
sections.forEach(section => {
  observer.observe(section);
});

  
  