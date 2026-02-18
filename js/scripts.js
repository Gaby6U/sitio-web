// ============================================
// IA CIBERSEGURIDAD - JS FINAL CORREGIDO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. EFECTO MATRIX RAIN (FONDO)
    // ============================================
    const canvas = document.createElement('canvas');
    canvas.id = 'matrix-canvas';
    document.body.insertBefore(canvas, document.body.firstChild);
    
    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*';
    const charArray = chars.split('');
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    function drawMatrix() {
        ctx.fillStyle = 'rgba(5, 5, 8, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = charArray[Math.floor(Math.random() * charArray.length)];
            
            if (Math.random() > 0.975) {
                ctx.fillStyle = '#fff';
            } else if (Math.random() > 0.95) {
                ctx.fillStyle = '#00f3ff';
            } else {
                ctx.fillStyle = '#00ff41';
            }
            
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(drawMatrix, 35);
    
    // ============================================
    // 2. PARTÍCULAS (SIN CAMBIOS, FUNCIONA BIEN)
    // ============================================
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: ['#00f3ff', '#00ff41', '#bf00ff'] },
                shape: { type: 'circle' },
                opacity: { value: 0.6, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#00f3ff',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: true,
                    out_mode: 'out'
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: true, mode: 'push' }
                }
            }
        });
    }
    
    // ============================================
    // 3. NAVEGACIÓN SUAVE (CORREGIDA)
    // ============================================
    document.querySelectorAll('.nav-cyber a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                // Offset para el menú fijo (100px de espacio)
                const offsetTop = target.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ============================================
    // 4. MODAL DE IMÁGENES (CORREGIDO)
    // ============================================
    window.ampliarImagen = function(elemento) {
        const modal = document.getElementById('modal-imagen');
        const imgAmpliada = document.getElementById('img-ampliada');
        const caption = document.getElementById('caption');
        const img = elemento.querySelector('img');
        const texto = elemento.querySelector('.overlay span')?.textContent || '';
        
        if (modal && imgAmpliada) {
            modal.style.display = 'block';
            imgAmpliada.src = img.src;
            if (caption) caption.textContent = texto;
            
            // Prevenir scroll del body
            document.body.style.overflow = 'hidden';
        }
    };
    
    window.cerrarModal = function() {
        const modal = document.getElementById('modal-imagen');
        if (modal) {
            modal.style.display = 'none';
            // Restaurar scroll
            document.body.style.overflow = 'auto';
        }
    };
    
    // Cerrar modal con click fuera
    window.onclick = function(event) {
        const modal = document.getElementById('modal-imagen');
        if (event.target === modal) {
            cerrarModal();
        }
    };
    
    // Cerrar con ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            cerrarModal();
        }
    });
    
    // ============================================
    // 5. ANIMACIÓN DE ENTRADA AL HACER SCROLL
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Animación especial para tarjetas
                if (entry.target.classList.contains('dato') || 
                    entry.target.classList.contains('video-card') ||
                    entry.target.classList.contains('imagen-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);
    
    // Observar elementos
    const elementosParaAnimar = document.querySelectorAll(
        '.dato, .video-card, .imagen-card, .stat, .parrafo-innovacion, .tabla-especificaciones tr'
    );
    
    elementosParaAnimar.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease-out ${index * 0.1}s`;
        revealObserver.observe(el);
    });
    
    // ============================================
    // 6. CONTADORES ANIMADOS (CORREGIDO)
    // ============================================
    const contadoresObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animarContadores();
                contadoresObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const estadisticas = document.querySelector('.estadisticas');
    if (estadisticas) {
        contadoresObserver.observe(estadisticas);
    }
    
    function animarContadores() {
        const numeros = document.querySelectorAll('.numero');
        
        numeros.forEach((numero, index) => {
            const valorFinal = numero.textContent;
            const esPorcentaje = valorFinal.includes('%');
            const esBillones = valorFinal.includes('B');
            const valorNumerico = parseFloat(valorFinal.replace(/[^0-9.]/g, ''));
            
            let valorActual = 0;
            const duracion = 2000;
            const pasos = 60;
            const incremento = valorNumerico / pasos;
            const sufijo = esPorcentaje ? '%' : (esBillones ? 'B' : '');
            const prefijo = valorFinal.includes('$') ? '$' : '';
            
            let pasoActual = 0;
            
            const timer = setInterval(() => {
                pasoActual++;
                valorActual += incremento;
                
                if (pasoActual >= pasos) {
                    valorActual = valorNumerico;
                    clearInterval(timer);
                }
                
                numero.textContent = prefijo + Math.floor(valorActual) + sufijo;
            }, duracion / pasos);
        });
    }
    
    // ============================================
    // 7. EFECTO TYPEWRITER PARA SUBTÍTULO
    // ============================================
    const subtitulo = document.querySelector('.subtitulo');
    if (subtitulo) {
        const textoOriginal = subtitulo.textContent;
        subtitulo.textContent = '';
        subtitulo.style.borderRight = '2px solid #00ff41';
        subtitulo.style.display = 'inline-block';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            if (i < textoOriginal.length) {
                subtitulo.textContent += textoOriginal.charAt(i);
                i++;
            } else {
                clearInterval(typeInterval);
                setTimeout(() => {
                    subtitulo.style.borderRight = 'none';
                }, 1000);
            }
        }, 50);
    }
    
    // ============================================
    // 8. EFECTO HOLOGRAMA EN DATOS
    // ============================================
    const datos = document.querySelectorAll('.dato');
    datos.forEach(dato => {
        dato.addEventListener('mouseenter', function() {
            // Crear línea de escaneo
            const scanLine = document.createElement('div');
            scanLine.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 2px;
                background: #00f3ff;
                box-shadow: 0 0 10px #00f3ff;
                animation: scanDown 0.6s ease-out forwards;
                pointer-events: none;
                z-index: 10;
            `;
            this.appendChild(scanLine);
            setTimeout(() => scanLine.remove(), 600);
        });
    });
    
    // Agregar keyframes dinámicamente
    const style = document.createElement('style');
    style.textContent = `
        @keyframes scanDown {
            0% { top: 0; opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
        .active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // ============================================
    // 9. PREVENIR PROBLEMAS CON VIDEOS
    // ============================================
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        // Asegurar que los videos no se desborden
        video.addEventListener('loadedmetadata', function() {
            this.style.width = '100%';
            this.style.height = '100%';
            this.style.objectFit = 'cover';
        });
        
        // Manejar errores
        video.addEventListener('error', function() {
            console.log('Error cargando video:', this.src);
            this.parentElement.innerHTML = '<p style="color: #00f3ff; text-align: center; padding: 20px;">Video no disponible</p>';
        });
    });
    
    // ============================================
    // 10. MENÚ ACTIVO AL HACER SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-cyber a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            link.style.textShadow = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#00ff41';
                link.style.textShadow = '0 0 10px #00ff41';
            }
        });
    });
    
    console.log('%c🔒 SISTEMA DE CIBERSEGURIDAD IA ACTIVADO', 'color: #00ff41; font-size: 20px; font-family: monospace;');
});