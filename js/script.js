/**
 * TechZone - JavaScript Principal
 * Funcionalidades interactivas de la tienda de informática
 */

document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // MENÚ MÓVIL
    // ============================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', function() {
            navList.classList.toggle('active');
            
            // Cambiar icono del botón
            const icon = this.querySelector('i');
            if (navList.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Cerrar menú al hacer clic en un enlace
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }

    // ============================================
    // ANIMACIÓN DE CONTADORES (ESTADÍSTICAS)
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString('es-ES');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target.toLocaleString('es-ES');
            }
        };

        updateCounter();
    };

    // Observer para activar animación cuando sea visible
    const observerOptions = {
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // ============================================
    // CARRITO DE COMPRAS (SIMULACIÓN)
    // ============================================
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartCount++;
            
            // Animación del botón
            this.innerHTML = '<i class="fas fa-check"></i> Añadido';
            this.style.background = '#22c55e';
            
            // Efecto de notificación
            showNotification('¡Producto añadido al carrito!', 'success');
            
            // Restaurar botón después de 2 segundos
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-cart-plus"></i> Añadir al carrito';
                this.style.background = '';
            }, 2000);
        });
    });

    // ============================================
    // SISTEMA DE NOTIFICACIONES
    // ============================================
    function showNotification(message, type = 'info') {
        // Eliminar notificación anterior si existe
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        `;

        // Estilos inline para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : '#2563eb'};
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;

        // Añadir estilos de animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Eliminar después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // ============================================
    // FORMULARIO DE NEWSLETTER
    // ============================================
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                showNotification('¡Gracias por suscribirte!', 'success');
                this.reset();
            }
        });
    }

    // ============================================
    // FORMULARIO DE CONTACTO
    // ============================================
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validación básica
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;
            const privacidad = this.querySelector('input[name="privacidad"]').checked;
            
            if (!nombre || !email || !asunto || !mensaje) {
                showNotification('Por favor, completa todos los campos obligatorios', 'error');
                return;
            }
            
            if (!privacidad) {
                showNotification('Debes aceptar la política de privacidad', 'error');
                return;
            }
            
            // Simulación de envío
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
                this.reset();
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensaje';
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // ============================================
    // FILTROS DE PRODUCTOS
    // ============================================
    const applyFiltersBtn = document.getElementById('applyFilters');
    const clearFiltersBtn = document.getElementById('clearFilters');
    
    if (applyFiltersBtn) {
        applyFiltersBtn.addEventListener('click', function() {
            showNotification('Filtros aplicados', 'success');
            // Aquí iría la lógica real de filtrado
        });
    }
    
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            // Limpiar todos los checkboxes y radios
            document.querySelectorAll('.filter-group input').forEach(input => {
                if (input.type === 'checkbox') {
                    input.checked = false;
                } else if (input.type === 'radio' && input.value === 'all') {
                    input.checked = true;
                }
            });
            showNotification('Filtros limpiados', 'info');
        });
    }

    // ============================================
    // ORDENACIÓN DE PRODUCTOS
    // ============================================
    const sortSelect = document.getElementById('sort');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const value = this.value;
            showNotification(`Ordenando por: ${this.options[this.selectedIndex].text}`, 'info');
            // Aquí iría la lógica real de ordenación
        });
    }

    // ============================================
    // SMOOTH SCROLL PARA ANCLAS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // EFECTO DE SCROLL EN HEADER
    // ============================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // ============================================
    // LAZY LOADING DE IMÁGENES (SIMULACIÓN)
    // ============================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });

    // ============================================
    // FAQ ACCORDION
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const summary = item.querySelector('summary');
        
        summary.addEventListener('click', function(e) {
            // Cerrar otros items abiertos (opcional)
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.hasAttribute('open')) {
                    otherItem.removeAttribute('open');
                }
            });
        });
    });

    // ============================================
    // VALIDACIÓN DE FORMULARIOS EN TIEMPO REAL
    // ============================================
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('invalid')) {
                validateField(this);
            }
        });
    });

    function validateField(field) {
        const value = field.value.trim();
        
        // Remover estilos previos
        field.classList.remove('valid', 'invalid');
        
        if (field.hasAttribute('required') && !value) {
            field.classList.add('invalid');
            return false;
        }
        
        // Validación de email
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.classList.add('invalid');
                return false;
            }
        }
        
        // Validación de teléfono
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[0-9+\-\s()]{9,}$/;
            if (!phoneRegex.test(value)) {
                field.classList.add('invalid');
                return false;
            }
        }
        
        if (value) {
            field.classList.add('valid');
        }
        
        return true;
    }

    // Estilos adicionales para validación
    const validationStyles = document.createElement('style');
    validationStyles.textContent = `
        .contact-form input.valid,
        .contact-form select.valid,
        .contact-form textarea.valid {
            border-color: #22c55e;
        }
        
        .contact-form input.invalid,
        .contact-form select.invalid,
        .contact-form textarea.invalid {
            border-color: #ef4444;
            background-color: #fef2f2;
        }
    `;
    document.head.appendChild(validationStyles);

    // ============================================
    // PAGINACIÓN
    // ============================================
    const pageButtons = document.querySelectorAll('.page-btn:not(:disabled)');
    
    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos
            pageButtons.forEach(b => b.classList.remove('active'));
            
            // Si no es flecha, añadir active
            if (!this.querySelector('i')) {
                this.classList.add('active');
            }
            
            // Scroll hacia arriba de la sección de productos
            const productsSection = document.querySelector('.products-section');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ============================================
    // ANIMACIONES AL SCROLL
    // ============================================
    const animatedElements = document.querySelectorAll('.category-card, .product-card, .service-card, .team-member, .mvv-card');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        animationObserver.observe(el);
    });

    console.log('🖥️ TechZone - Todos los scripts cargados correctamente');
});