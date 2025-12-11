document.addEventListener('DOMContentLoaded', function() {
    // Данные скриншотов
    const screenshotData = {
        ais: [
            {
                src: 'ais_main_screen.png',
                title: '1. Главный экран',
                description: 'Основная панель управления системой',
                filename: 'ais_main_screen.png',
                type: 'desktop'
            },
            {
                src: 'ais_add_movie.png',
                title: '2. Окно добавления фильма',
                description: 'Форма для добавления новых фильмов в каталог',
                filename: 'ais_add_movie.png',
                type: 'desktop'
            },
            {
                src: 'ais_clients.png',
                title: '3. Окно клиентов',
                description: 'Управление базой данных клиентов',
                filename: 'ais_clients.png',
                type: 'desktop'
            },
            {
                src: 'ais_rentals.png',
                title: '4. Окно аренд',
                description: 'Оформление и отслеживание аренд фильмов',
                filename: 'ais_rentals.png',
                type: 'desktop'
            },
            {
                src: 'ais_reports.png',
                title: '5. Окно отчетности',
                description: 'Формирование отчетов и статистики',
                filename: 'ais_reports.png',
                type: 'desktop'
            },
            {
                src: 'ais_admin.png',
                title: '6. Администрирование',
                description: 'Настройки системы и управление пользователями',
                filename: 'ais_admin.png',
                type: 'desktop'
            }
        ],
        mobile: [
            {
                src: 'mobile_menu.png',
                title: '1. Меню приложения',
                description: 'Основное меню навигации по приложению',
                filename: 'mobile_menu.png',
                type: 'mobile'
            },
            {
                src: 'mobile_home.png',
                title: '2. Главный экран',
                description: 'Лента рекомендованных и новых фильмов',
                filename: 'mobile_home.png',
                type: 'mobile'
            },
            {
                src: 'mobile_purchase.png',
                title: '3. Покупка фильма',
                description: 'Экран оформления покупки фильма',
                filename: 'mobile_purchase.png',
                type: 'mobile'
            },
            {
                src: 'mobile_library.png',
                title: '4. Купленные фильмы',
                description: 'Библиотека купленных/арендованных фильмов',
                filename: 'mobile_library.png',
                type: 'mobile'
            }
        ]
    };

    // Глобальные переменные для lightbox
    let currentGallery = [];
    let currentIndex = 0;

    // Загружаем скриншоты
    function loadScreenshots() {
        // Загружаем скриншоты АИС
        const aisGrid = document.querySelector('#ais .screenshot-grid');
        if (aisGrid) {
            screenshotData.ais.forEach((screenshot, index) => {
                const item = createScreenshotItem(screenshot, index, 'ais');
                aisGrid.appendChild(item);
            });
        }

        // Загружаем скриншоты мобильного приложения
        const mobileGrid = document.querySelector('#mobile .screenshot-grid');
        if (mobileGrid) {
            screenshotData.mobile.forEach((screenshot, index) => {
                const item = createScreenshotItem(screenshot, index, 'mobile');
                mobileGrid.appendChild(item);
            });
        }
    }

    // Создаем элемент скриншота
    function createScreenshotItem(screenshot, index, galleryType) {
        const div = document.createElement('div');
        div.className = 'screenshot-item';
        div.dataset.index = index;
        div.dataset.gallery = galleryType;
        
        const isMobile = screenshot.type === 'mobile';
        const previewClass = isMobile ? 'screenshot-preview mobile' : 'screenshot-preview';
        
        div.innerHTML = `
            <div class="${previewClass}">
                <img src="${screenshot.src}" alt="${screenshot.title}" class="screenshot-image" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"150\" viewBox=\"0 0 200 150\"><rect width=\"200\" height=\"150\" fill=\"%23f0f0f0\"/><text x=\"50%\" y=\"50%\" font-family=\"Arial\" font-size=\"14\" fill=\"%23666\" text-anchor=\"middle\" dy=\".3em\">${screenshot.title}</text></svg>';">
            </div>
            <h4>${screenshot.title}</h4>
            <p>${screenshot.description}</p>
            <span class="file-name">${screenshot.filename}</span>
        `;
        
        // Добавляем обработчик клика
        div.addEventListener('click', () => openLightbox(galleryType, index));
        
        return div;
    }

    // Lightbox функции
    function openLightbox(galleryType, index) {
        currentGallery = screenshotData[galleryType];
        currentIndex = index;
        
        const lightbox = document.getElementById('lightbox');
        const img = document.getElementById('lightbox-img');
        const title = document.getElementById('lightbox-title');
        const filename = document.getElementById('lightbox-filename');
        
        if (currentGallery[currentIndex]) {
            const screenshot = currentGallery[currentIndex];
            img.src = screenshot.src;
            img.alt = screenshot.title;
            title.textContent = screenshot.title + ' - ' + screenshot.description;
            filename.textContent = screenshot.filename;
            
            lightbox.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }

    function closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function changeSlide(direction) {
        currentIndex += direction;
        
        if (currentIndex >= currentGallery.length) {
            currentIndex = 0;
        } else if (currentIndex < 0) {
            currentIndex = currentGallery.length - 1;
        }
        
        openLightbox(currentGallery === screenshotData.ais ? 'ais' : 'mobile', currentIndex);
    }

    // Инициализация lightbox
    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        const closeBtn = document.querySelector('.close-lightbox');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        
        // Закрытие по клику на крестик
        if (closeBtn) {
            closeBtn.addEventListener('click', closeLightbox);
        }
        
        // Закрытие по клику вне изображения
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Кнопки навигации
        if (prevBtn) {
            prevBtn.addEventListener('click', () => changeSlide(-1));
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => changeSlide(1));
        }
        
        // Закрытие по клавише Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.style.display === 'block') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft' && lightbox.style.display === 'block') {
                changeSlide(-1);
            } else if (e.key === 'ArrowRight' && lightbox.style.display === 'block') {
                changeSlide(1);
            }
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(item => {
                    item.classList.remove('active');
                });
                this.classList.add('active');
                
                // Smooth scroll to section
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Show/hide code preview
    document.querySelectorAll('.show-code-btn').forEach(button => {
        button.addEventListener('click', function() {
            const codePreview = this.nextElementSibling;
            if (codePreview.style.display === 'block') {
                codePreview.style.display = 'none';
                this.textContent = 'Показать логику решения';
            } else {
                codePreview.style.display = 'block';
                this.textContent = 'Скрыть логику решения';
            }
        });
    });
    
    // Scroll to top button
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.style.display = 'flex';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Task card animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe task cards
    document.querySelectorAll('.task-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Observe project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Animate stats on scroll
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stats = entry.target.querySelectorAll('.stat');
                stats.forEach((stat, index) => {
                    setTimeout(() => {
                        stat.style.opacity = '1';
                        stat.style.transform = 'translateY(0)';
                    }, index * 200);
                });
            }
        });
    }, { threshold: 0.3 });
    
    const summaryCard = document.querySelector('.summary-card');
    if (summaryCard) {
        const stats = summaryCard.querySelectorAll('.stat');
        stats.forEach(stat => {
            stat.style.opacity = '0';
            stat.style.transform = 'translateY(20px)';
            stat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        statsObserver.observe(summaryCard);
    }
    
    // Highlight active section on scroll
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // Проверка наличия изображений
    function checkImages() {
        const allImages = [
            ...screenshotData.ais.map(img => img.src),
            ...screenshotData.mobile.map(img => img.src)
        ];
        
        console.log('Проверка наличия файлов скриншотов:');
        allImages.forEach(src => {
            const img = new Image();
            img.onload = () => console.log(`✓ ${src} - файл найден`);
            img.onerror = () => console.log(`✗ ${src} - файл не найден`);
            img.src = src;
        });
    }
    
    // Инициализация
    loadScreenshots();
    initLightbox();
    checkImages();
    
    // Инициализация с активным первым разделом
    if (window.location.hash) {
        const activeLink = document.querySelector(`.nav-link[href="${window.location.hash}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    } else {
        document.querySelector('.nav-link').classList.add('active');
    }
});