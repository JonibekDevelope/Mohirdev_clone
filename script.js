        const productsData = [
            { "id": 1, "title": "Sun'iy Intellekt Kelajagi", "image": "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&h=450" },
            { "id": 2, "title": "Kiberpank Android Robototexnika", "image": "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=1200&h=450" },
            { "id": 3, "title": "Kvant Texnologiyalari", "image": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=450" },
            { "id": 4, "title": "Mukammal Kodlash San'ati", "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&h=450" }
        ];

        const track = document.getElementById('bannerTrack');
        const dotsContainer = document.getElementById('bannerDots');
        
        let currentIndex = 1;
        const slideWidth = 100;
        let autoSlideInterval;
        let isTransitioning = false; // "Bug"larning oldini olish uchun blokator

        // 1. Slaydlar va nuqtalarni yaratish
        function initSlider() {
            productsData.forEach((product, index) => {
                const slide = document.createElement('div');
                slide.classList.add('slide');
                slide.innerHTML = `
                    <img src="${product.image}" alt="${product.title}">
                    <div class="slide-overlay"><h2>${product.title}</h2></div>
                `;
                track.appendChild(slide);

                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                
                dot.addEventListener('click', () => {
                    if (isTransitioning) return; // Animatsiya ketayotganda bosishni taqiqlash
                    goToSlide(index + 1);
                    resetAutoSlide();
                });

                dotsContainer.appendChild(dot);
            });

            // Klonlarni yaratish
            const slides = Array.from(track.children);
            const firstClone = slides[0].cloneNode(true);
            const lastClone = slides[slides.length - 1].cloneNode(true);

            // Klonlarga maxsus klass beramiz (ajratib olish uchun)
            firstClone.id = 'first-clone';
            lastClone.id = 'last-clone';

            track.appendChild(firstClone);
            track.insertBefore(lastClone, slides[0]);

            // Boshlang'ich joylashuv
            track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
        }

        // 2. Nuqtalarni yangilash
        function updateDots() {
            const dots = Array.from(dotsContainer.children);
            let dotIndex = currentIndex - 1;

            // Klonlar turgan joyga qarab nuqta indeksini to'g'rilash
            if (currentIndex === track.children.length - 1) dotIndex = 0;
            if (currentIndex === 0) dotIndex = dots.length - 1;

            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === dotIndex);
            });
        }

        // 3. Slayderni surish
        function moveSlider() {
            if (isTransitioning) return;
            isTransitioning = true;

            currentIndex++;
            track.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
            track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
            
            updateDots();
        }

        // 4. Klonlarni tekshirish (Eng muhim joyi - BU YERDA BUG TUZATILDI)
        track.addEventListener('transitionend', () => {
            isTransitioning = false; // Animatsiya tugadi, bosish ochiladi
            const allSlides = track.children;

            // Agar oxirgi klonga yetgan bo'lsak, sezdirmasdan 1-haqiqiy slaydga sakraymiz
            if (allSlides[currentIndex].id === 'first-clone') {
                track.style.transition = "none";
                currentIndex = 1;
                track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
            }

            // Agar birinchi klonga yetgan bo'lsak (orqaga qaytishda), oxirgi haqiqiy slaydga sakraymiz
            if (allSlides[currentIndex].id === 'last-clone') {
                track.style.transition = "none";
                currentIndex = allSlides.length - 2;
                track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
            }
        });

        function goToSlide(index) {
            isTransitioning = true;
            currentIndex = index;
            track.style.transition = "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
            track.style.transform = `translateX(-${currentIndex * slideWidth}%)`;
            updateDots();
        }

        function startAutoSlide() {
            autoSlideInterval = setInterval(moveSlider, 4000);
        }

        function resetAutoSlide() {
            clearInterval(autoSlideInterval);
            startAutoSlide();
        }

        initSlider();
        startAutoSlide();