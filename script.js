/**
 * ESCUELA MUNICIPAL DE ARTES PLÁSTICAS LA MUSTO
 * Lógica e Interactividad JavaScript
 * Formato inspirado en Centro Valenciano y diseño fiel a capturas La Musto
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. BASE DE DATOS DE TALLERES Y ÁREAS
       ========================================================================== */
    const workshopsData = {
        'terracota': {
            id: 'terracota',
            area: 'ceramica',
            areaName: 'Área cerámica',
            title: 'Un encuentro con la terracota y el fuego',
            teacher: 'Fabiana Sacnun',
            schedule: 'viernes 24/7 de 15 a 19 h y viernes 31/7 de 10 a 18 h',
            capacity: '25',
            requirements: 'saber modelar arcilla',
            description: 'Amasar la arcilla, producir un objeto y atravesar el proceso de la quema es una experiencia fuera del tiempo, nos conecta con nuestros antepasados y siembra futuros posibles. La propuesta es abierta a la comunidad y se realizará en dos encuentros. Durante el primero se construirán pequeñas piezas de arcillas rojas mientras se analiza cómo se realizó ese tipo de cerámica en las culturas de pueblos originarios y cómo se ha resignificado en la actualidad. En el segundo encuentro, se realizará una quema a leña participativa de todas las piezas realizadas, en el horno de la escuela. Las piezas podrán ser retiradas la semana siguiente.',
            photo1: 'assets/images/ceramica_fuego.jpg',
            photo2: 'assets/images/ceramica_vasijas.jpg',
            themeBg: '#F8D8D3' // Fondo rosa característico del modal de Imagen 1
        },
        'raku': {
            id: 'raku',
            area: 'ceramica',
            areaName: 'Área cerámica',
            title: 'Raku, breve e intenso',
            teacher: 'Javier Carricajo',
            schedule: 'Sábados de 9:00 a 13:00 h',
            capacity: '20',
            requirements: 'iniciación en cerámica previa',
            description: 'A partir de la realización de piezas simples con pastas que resistan el choque térmico, pondremos el énfasis en los procesos de horneados, acabados y esmaltes característicos de la milenaria técnica oriental del Rakú. Los estudiantes retirarán sus piezas incandescentes del horno y las someterán a reducción con aserrín y hojas en el patio.',
            photo1: 'assets/images/raku.jpg',
            photo2: 'assets/images/ceramica_vasijas.jpg',
            themeBg: '#F8D8D3'
        },
        'foto-digital': {
            id: 'foto-digital',
            area: 'fotografia',
            areaName: 'Área fotografía',
            title: 'Introducción a la fotografía digital',
            teacher: 'Pablo Gómez',
            schedule: 'Martes y Jueves de 18:00 a 20:30 h',
            capacity: '22',
            requirements: 'cámara digital o celular con modo manual',
            description: 'A través de consignas concretas investigaremos las partes de la cámara: encuadre, enfoque, ISO, diafragmas y velocidades, profundidad de campo. Fotometría. Sensores. Resolución. Nociones de archivo digital y postproducción.',
            photo1: 'assets/images/fotografia_alumnos.jpg',
            photo2: 'assets/images/fotografia_muestra.jpg',
            themeBg: '#DCEBFA' // Fondo celeste suave
        },
        'foto-ensayo': {
            id: 'foto-ensayo',
            area: 'fotografia',
            areaName: 'Área fotografía',
            title: 'Ensayo fotográfico',
            teacher: 'Andrea Ostera',
            schedule: 'Miércoles de 16:00 a 19:00 h',
            capacity: '18',
            requirements: 'manejo básico de cámara',
            description: 'Centrado en la producción de imágenes, el taller brinda las herramientas para el desarrollo de un proyecto en el que la organización de la narrativa es parte fundamental. Trabajaremos sobre la curaduría, secuenciación y edición de un ensayo autoral propio.',
            photo1: 'assets/images/fotografia_muestra.jpg',
            photo2: 'assets/images/fotografia_alumnos.jpg',
            themeBg: '#DCEBFA'
        },
        'libro-objeto': {
            id: 'libro-objeto',
            area: 'diseno',
            areaName: 'Área diseño',
            title: 'Libro objeto: estrella, túnel y más',
            teacher: 'Laura Glusman',
            schedule: 'Lunes de 15:00 a 18:00 h',
            capacity: '20',
            requirements: 'ninguno, ganas de doblar, pegar y narrar',
            description: 'Un taller práctico y experimental donde exploraremos el universo del libro-objeto como medio artístico. A través de la construcción de estructuras como el libro estrella, el libro túnel y otros formatos tridimensionales, cada estudiante descubrirá nuevas posibilidades narrativas en el cruce entre arte, diseño y escultura en papel.',
            photo1: 'assets/images/diseno_libros.jpg',
            photo2: 'assets/images/cmyk.jpg',
            themeBg: '#FDF1CC' // Fondo amarillo pastel
        },
        'geometria-cmyk': {
            id: 'geometria-cmyk',
            area: 'diseno',
            areaName: 'Área diseño',
            title: 'Geometría en CMYK',
            teacher: 'Carlos Herrera',
            schedule: 'Jueves de 17:00 a 20:00 h',
            capacity: '25',
            requirements: 'curiosidad visual y exploración',
            description: 'Una invitación a descubrir el universo del color a través del juego y la geometría. En cada clase abordaremos una propuesta cromática diferente, construyendo un recorrido completo desde los tonos primarios hasta la sutileza de la isovalencia y el contraste óptico.',
            photo1: 'assets/images/cmyk.jpg',
            photo2: 'assets/images/diseno_libros.jpg',
            themeBg: '#FDF1CC'
        },
        'filigrana': {
            id: 'filigrana',
            area: 'artesania',
            areaName: 'Área Artesanía',
            title: 'Filigrana: relieves en papel',
            teacher: 'Mariana De Matteis',
            schedule: 'Martes de 15:00 a 18:00 h',
            capacity: '18',
            requirements: 'ninguno',
            description: 'Taller práctico para aprender la técnica de filigrana. Durante un cuatrimestre trabajaremos sobre el plano ensamblando papel para crear composiciones con relieve y altura.',
            photo1: 'assets/images/artesania_filigrana.jpg',
            photo2: 'assets/images/textil_ceramica.jpg',
            themeBg: '#EBDDF7' // Fondo lila/púrpura suave
        },
        'textil-ceramica': {
            id: 'textil-ceramica',
            area: 'artesania',
            areaName: 'Área Artesanía',
            title: 'Contrapunto 1- Cerámica y textil',
            teacher: 'Silvia Lenardón & Virginia Negri',
            schedule: 'Viernes de 16:00 a 19:30 h',
            capacity: '20',
            requirements: 'ninguno',
            description: 'El taller es una invitación a rastrear diálogos posibles entre dos materialidades, entre lo blando y lo duro, lo rígido y lo manipulable. Trataremos de encontrar aquello que establezca tanto contraste como armonía de estos supuestos opuestos, creando objetos que ronden entre lo utilitario y lo escultórico.',
            photo1: 'assets/images/textil_ceramica.jpg',
            photo2: 'assets/images/ceramica_vasijas.jpg',
            themeBg: '#EBDDF7'
        }
    };

    /* ==========================================================================
       2. MODAL DE DETALLE DE TALLER (EXACTO A IMAGEN 1)
       ========================================================================== */
    const workshopModal = document.getElementById('workshop-detail-modal');
    const workshopWindow = document.getElementById('workshop-modal-window');
    const workshopCloseBtn = document.getElementById('workshop-modal-close');
    const modalTitle = document.getElementById('modal-workshop-title');
    const modalTeacher = document.getElementById('modal-workshop-teacher');
    const modalSchedule = document.getElementById('modal-workshop-schedule');
    const modalCapacity = document.getElementById('modal-workshop-capacity');
    const modalRequirements = document.getElementById('modal-workshop-requirements');
    const modalDesc = document.getElementById('modal-workshop-desc');
    const modalPhoto1 = document.getElementById('modal-photo-1');
    const modalPhoto2 = document.getElementById('modal-photo-2');
    const btnTriggerInscription = document.getElementById('btn-trigger-inscription');
    const btnBackToSchedules = document.getElementById('btn-back-to-schedules');
    const schedulesModal = document.getElementById('schedules-modal');

    let currentSelectedWorkshop = 'terracota';
    let openedFromSchedules = false;

    function openWorkshopModal(workshopId, fromSchedules = false) {
        const item = workshopsData[workshopId];
        if (!item) return;

        currentSelectedWorkshop = workshopId;
        openedFromSchedules = fromSchedules;

        // Si se abrió desde la tabla de horarios, ocultamos temporalmente el modal de horarios
        // y mostramos el botón "Volver a Horarios" para que no quede tapado ni abajo
        if (openedFromSchedules) {
            if (btnBackToSchedules) btnBackToSchedules.style.display = 'inline-flex';
            if (schedulesModal) {
                schedulesModal.classList.remove('active');
            }
        } else {
            if (btnBackToSchedules) btnBackToSchedules.style.display = 'none';
        }

        // Actualizar contenido
        modalTitle.textContent = item.title;
        modalTeacher.textContent = item.teacher;
        modalSchedule.textContent = item.schedule;
        modalCapacity.textContent = item.capacity;
        modalRequirements.textContent = item.requirements;
        modalDesc.innerHTML = `<p>${item.description}</p>`;
        modalPhoto1.src = item.photo1;
        modalPhoto1.alt = `${item.title} - Imagen 1`;
        modalPhoto2.src = item.photo2;
        modalPhoto2.alt = `${item.title} - Imagen 2`;

        // Fondo temático fiel al mockup (Rosa para cerámica, celeste para foto, etc.)
        workshopWindow.style.backgroundColor = item.themeBg || '#F8D8D3';

        // Mostrar modal de taller por encima de todo
        workshopModal.classList.add('active');
        workshopModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeWorkshopModal() {
        workshopModal.classList.remove('active');
        workshopModal.setAttribute('aria-hidden', 'true');

        if (openedFromSchedules) {
            openedFromSchedules = false;
            // Restaurar suavemente el modal de horarios
            if (schedulesModal) {
                schedulesModal.classList.add('active');
                schedulesModal.setAttribute('aria-hidden', 'false');
            }
        } else {
            document.body.style.overflow = '';
        }
    }

    // Botón para volver a la tabla de horarios
    if (btnBackToSchedules) {
        btnBackToSchedules.addEventListener('click', (e) => {
            e.preventDefault();
            closeWorkshopModal();
        });
    }

    // Eventos para botones que abren taller
    document.querySelectorAll('.open-workshop-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const wId = btn.getAttribute('data-workshop-id');
            const isFromSchedules = !!btn.closest('#schedules-modal') || !!btn.closest('.schedules-table');
            openWorkshopModal(wId, isFromSchedules);
        });
    });

    if (workshopCloseBtn) {
        workshopCloseBtn.addEventListener('click', closeWorkshopModal);
    }

    workshopModal.addEventListener('click', (e) => {
        if (e.target === workshopModal) {
            closeWorkshopModal();
        }
    });

    /* ==========================================================================
       3. MODAL DE INSCRIPCIÓN MULTIPASO (ESTILO CENTRO VALENCIANO)
       ========================================================================== */
    const enrollmentModal = document.getElementById('enrollment-modal');
    const enrollmentCloseBtn = document.getElementById('enrollment-modal-close');
    const enrollmentForm = document.getElementById('enrollment-form');
    const regWorkshopSelect = document.getElementById('reg-workshop-select');
    const btnNextToStep2 = document.getElementById('btn-next-to-step-2');
    const btnBackToStep1 = document.getElementById('btn-back-to-step-1');
    const btnFinishEnrollment = document.getElementById('btn-finish-enrollment');

    function openEnrollmentModal(preselectId) {
        closeWorkshopModal(); // Si venía del modal de taller, lo cerramos

        if (preselectId && regWorkshopSelect) {
            regWorkshopSelect.value = preselectId;
        }

        // Resetear al paso 1
        setEnrollmentStep(1);

        enrollmentModal.classList.add('active');
        enrollmentModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeEnrollmentModal() {
        enrollmentModal.classList.remove('active');
        enrollmentModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function setEnrollmentStep(stepNumber) {
        // Paneles
        document.querySelectorAll('.form-step-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        const currentPane = document.querySelector(`.form-step-pane[data-step-pane="${stepNumber}"]`);
        if (currentPane) currentPane.classList.add('active');

        // Indicador de pasos
        document.querySelectorAll('.step-node').forEach(node => {
            const num = parseInt(node.getAttribute('data-step-indicator'));
            if (num <= stepNumber) {
                node.classList.add('active');
            } else {
                node.classList.remove('active');
            }
        });

        // Conectores
        const conn1 = document.getElementById('connector-1');
        const conn2 = document.getElementById('connector-2');
        if (conn1) conn1.classList.toggle('completed', stepNumber >= 2);
        if (conn2) conn2.classList.toggle('completed', stepNumber >= 3);
    }

    // Botón "INSCRIBETE AQUI" del modal de Imagen 1
    if (btnTriggerInscription) {
        btnTriggerInscription.addEventListener('click', () => {
            openEnrollmentModal(currentSelectedWorkshop);
        });
    }

    if (enrollmentCloseBtn) {
        enrollmentCloseBtn.addEventListener('click', closeEnrollmentModal);
    }

    enrollmentModal.addEventListener('click', (e) => {
        if (e.target === enrollmentModal) {
            closeEnrollmentModal();
        }
    });

    // Validar y avanzar a Paso 2
    if (btnNextToStep2) {
        btnNextToStep2.addEventListener('click', () => {
            const name = document.getElementById('reg-name').value.trim();
            const dni = document.getElementById('reg-dni').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const phone = document.getElementById('reg-phone').value.trim();
            const age = parseInt(document.getElementById('reg-age').value);

            if (!name || !dni || !email || !phone) {
                showToast('Por favor completá todos los campos requeridos (*)');
                return;
            }

            if (isNaN(age) || age < 16) {
                showToast('Los talleres de esta sección están destinados a mayores de 16 años.');
                return;
            }

            setEnrollmentStep(2);
        });
    }

    // Volver a Paso 1
    if (btnBackToStep1) {
        btnBackToStep1.addEventListener('click', () => {
            setEnrollmentStep(1);
        });
    }

    // Enviar inscripción y generar comprobante (Paso 3)
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const selectedWorkshopId = regWorkshopSelect.value;
            const item = workshopsData[selectedWorkshopId] || { title: 'Taller General' };
            const studentName = document.getElementById('reg-name').value.trim();

            // Llenar voucher
            const randomCode = 'MUSTO-2026-' + Math.floor(1000 + Math.random() * 9000);
            document.getElementById('voucher-code').textContent = randomCode;
            document.getElementById('voucher-student').textContent = studentName;
            document.getElementById('voucher-workshop').textContent = item.title;

            setEnrollmentStep(3);
            showToast('¡Inscripción confirmada! Guardá tu comprobante', 'success');
        });
    }

    if (btnFinishEnrollment) {
        btnFinishEnrollment.addEventListener('click', () => {
            enrollmentForm.reset();
            closeEnrollmentModal();
        });
    }

    /* ==========================================================================
       4. MODAL DE HORARIOS COMPLETOS 2026
       ========================================================================== */
    const schedulesCloseBtn = document.getElementById('schedules-modal-close');
    const openSchedulesBtn = document.getElementById('btn-horarios-2026');

    function openSchedules() {
        if (schedulesModal) {
            schedulesModal.classList.add('active');
            schedulesModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeSchedules() {
        if (schedulesModal) {
            schedulesModal.classList.remove('active');
            schedulesModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    }

    if (openSchedulesBtn) {
        openSchedulesBtn.addEventListener('click', openSchedules);
    }

    if (schedulesCloseBtn) {
        schedulesCloseBtn.addEventListener('click', closeSchedules);
    }

    if (schedulesModal) {
        schedulesModal.addEventListener('click', (e) => {
            if (e.target === schedulesModal) closeSchedules();
        });
    }

    /* ==========================================================================
       5. TARJETA INTERACTIVA DE IDENTIDAD & SELECTOR DE COLORES
       ========================================================================== */
    // BASE DE DATOS DE LOS 4 COLORES DE LA MUSTO
    const colorsInfoData = {
        'rojo': {
            colorKey: 'rojo',
            colorName: 'Rojo',
            areaTag: 'Área Cerámica',
            filterId: 'ceramica',
            badgeBg: '#D82A20',
            badgeColor: '#FFFFFF',
            cardBg: '#FBEEEE',
            borderColor: '#D82A20',
            icon: 'fa-fire-flame-curved',
            title: 'Rojo • Cerámica y Fuego Ancestral',
            quote: '«Amasar la arcilla y atravesar la quema es una experiencia fuera del tiempo, nos conecta con nuestros antepasados y siembra futuros posibles.»',
            desc: 'El rojo simboliza la tierra, la terracota y el calor del fuego transformador. En La Musto disponemos de un histórico horno a leña en el patio y hornos de alta temperatura donde exploramos desde el modelado con arcillas rojas hasta las quemas reducidas de Rakú con humo y aserrín.',
            workshops: [
                { id: 'terracota', title: 'Un encuentro con la terracota y el fuego', btnBg: '#D82A20' },
                { id: 'raku', title: 'Raku, breve e intenso', btnBg: '#D82A20' }
            ]
        },
        'amarillo': {
            colorKey: 'amarillo',
            colorName: 'Amarillo',
            areaTag: 'Área Diseño',
            filterId: 'diseno',
            badgeBg: '#FFC800',
            badgeColor: '#181818',
            cardBg: '#FDF7E3',
            borderColor: '#FFC800',
            icon: 'fa-lightbulb',
            title: 'Amarillo • Luz, Color y Geometría',
            quote: '«El abordaje del arte como un nuevo modo de observación y representación del mundo mediante el juego y las exploraciones libres.»',
            desc: 'El amarillo representa la luminosidad, la experimentación espacial y la creatividad gráfica. Aquí abordamos el arte a través del universo del color en CMYK, la geometría lúdica y la construcción de libros-objeto tridimensionales (estrella, túnel, formatos desplegables).',
            workshops: [
                { id: 'libro-objeto', title: 'Libro objeto: estrella, túnel y más', btnBg: '#F0B800' },
                { id: 'geometria-cmyk', title: 'Geometría en CMYK', btnBg: '#F0B800' }
            ]
        },
        'purpura': {
            colorKey: 'purpura',
            colorName: 'Púrpura',
            areaTag: 'Área Artesanía',
            filterId: 'artesania',
            badgeBg: '#6A2789',
            badgeColor: '#FFFFFF',
            cardBg: '#F1ECF7',
            borderColor: '#6A2789',
            icon: 'fa-scissors',
            title: 'Púrpura • Materia, Trama y Relieve',
            quote: '«El diálogo fecundo entre dos materialidades: entre lo blando y lo duro, lo rígido y lo manipulable, entre lo utilitario y lo escultórico.»',
            desc: 'El púrpura evoca la paciente sensibilidad de las artes manuales y el cruce entre diversas materialidades. Trabajamos la técnica de filigrana en papel ensamblado para generar relieves volumétricos, y exploramos diálogos contemporáneos entre fibras textiles y cerámica.',
            workshops: [
                { id: 'filigrana', title: 'Filigrana: relieves en papel', btnBg: '#63328A' },
                { id: 'textil-ceramica', title: 'Contrapunto 1- Cerámica y textil', btnBg: '#63328A' }
            ]
        },
        'azul': {
            colorKey: 'azul',
            colorName: 'Azul',
            areaTag: 'Área Fotografía',
            filterId: 'fotografia',
            badgeBg: '#15579C',
            badgeColor: '#FFFFFF',
            cardBg: '#EAF3FB',
            borderColor: '#15579C',
            icon: 'fa-camera',
            title: 'Azul • Mirada, Río y Memoria Visual',
            quote: '«Un espacio para animarse a mirar, a pensar, a construir imágenes críticas y sensibles sobre el entorno que nos rodea.»',
            desc: 'El azul rinde homenaje a las aguas del río Paraná en Saladillo y a la captura de la luz. Los talleres abarcan desde los principios técnicos de la fotografía digital y analógica hasta la curaduría, edición y narración de ensayos fotográficos de autor.',
            workshops: [
                { id: 'foto-digital', title: 'Introducción a la fotografía digital', btnBg: '#2363B5' },
                { id: 'foto-ensayo', title: 'Ensayo fotográfico', btnBg: '#2363B5' }
            ]
        }
    };

    const colorButtons = document.querySelectorAll('.color-select-btn');
    const emblemVisualWrapper = document.getElementById('emblem-visual-wrapper');
    const colorDetailsUnfolded = document.getElementById('color-details-unfolded');
    const emblemHoverBadge = document.getElementById('emblem-hover-badge');

    const colorKeys = ['rojo', 'amarillo', 'purpura', 'azul'];
    let currentColorIndex = 0;

    function renderColorDetails(colorKey) {
        const data = colorsInfoData[colorKey];
        if (!data || !colorDetailsUnfolded) return;

        // Actualizar botón activo
        colorButtons.forEach(btn => {
            if (btn.getAttribute('data-color') === colorKey) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Resaltar el emblema con el color activo
        if (emblemVisualWrapper) {
            emblemVisualWrapper.style.borderColor = data.borderColor;
            emblemVisualWrapper.style.boxShadow = `0 12px 30px ${data.borderColor}40`;
        }

        if (emblemHoverBadge) {
            emblemHoverBadge.innerHTML = `<i class="fa-solid ${data.icon}"></i> Color ${data.colorName}`;
            emblemHoverBadge.style.opacity = '1';
        }

        // Fondo y contenido del cajón desplegable
        colorDetailsUnfolded.style.backgroundColor = data.cardBg;
        colorDetailsUnfolded.style.border = `1.5px solid ${data.borderColor}60`;

        const workshopsHtml = data.workshops.map(w => `
            <button class="color-workshop-chip-btn open-workshop-modal" data-workshop-id="${w.id}" style="background-color: ${w.btnBg};">
                <span>${w.title}</span>
                <i class="fa-solid fa-arrow-right"></i>
            </button>
        `).join('');

        colorDetailsUnfolded.innerHTML = `
            <div class="color-unfold-header">
                <div class="color-unfold-title" style="color: ${data.borderColor};">
                    <i class="fa-solid ${data.icon}"></i>
                    <span>${data.title}</span>
                </div>
                <span class="color-unfold-badge" style="background-color: ${data.badgeBg}; color: ${data.badgeColor};">
                    ${data.areaTag}
                </span>
            </div>

            <div class="color-unfold-quote" style="border-left-color: ${data.borderColor}; color: #333333;">
                ${data.quote}
            </div>

            <p class="color-unfold-desc">${data.desc}</p>

            <div class="color-unfold-workshops">
                <h5>Talleres destacados de este color:</h5>
                ${workshopsHtml}
            </div>

            <div class="color-unfold-footer">
                <a class="color-unfold-action-link" data-scroll-area="${data.filterId}">
                    <span>Ver todos los talleres del ${data.areaTag}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        `;

        // Eventos a los botones de talleres inyectados
        colorDetailsUnfolded.querySelectorAll('.open-workshop-modal').forEach(b => {
            b.addEventListener('click', (e) => {
                e.preventDefault();
                const wId = b.getAttribute('data-workshop-id');
                openWorkshopModal(wId);
            });
        });

        // Evento al link de ver todos los talleres del área
        const areaLink = colorDetailsUnfolded.querySelector('[data-scroll-area]');
        if (areaLink) {
            areaLink.addEventListener('click', () => {
                const targetArea = areaLink.getAttribute('data-scroll-area');
                const chip = document.querySelector(`.filter-chip[data-filter="${targetArea}"]`);
                if (chip) chip.click();
                const sec = document.getElementById('talleres');
                if (sec) sec.scrollIntoView({ behavior: 'smooth' });
            });
        }
    }

    // Escuchar clic en los botones de color
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const cKey = btn.getAttribute('data-color');
            currentColorIndex = colorKeys.indexOf(cKey);
            renderColorDetails(cKey);
        });
    });

    // Clic directo en el emblema para ciclar al siguiente color
    if (emblemVisualWrapper) {
        emblemVisualWrapper.addEventListener('click', () => {
            currentColorIndex = (currentColorIndex + 1) % colorKeys.length;
            renderColorDetails(colorKeys[currentColorIndex]);
        });
    }

    // Inicializar con Rojo desplegado por defecto
    renderColorDetails('rojo');

    // Botón "Explorar talleres del área" en la pestaña Fotografía
    const btnExploreArea = document.querySelector('[data-open-area="fotografia"]');
    if (btnExploreArea) {
        btnExploreArea.addEventListener('click', () => {
            const fotoFilter = document.querySelector('.filter-chip[data-filter="fotografia"]');
            if (fotoFilter) fotoFilter.click();
            const talleresSec = document.getElementById('talleres');
            if (talleresSec) talleresSec.scrollIntoView({ behavior: 'smooth' });
        });
    }

    /* ==========================================================================
       6. BUSCADOR INSTANTÁNEO EN LA CABECERA
       ========================================================================== */
    const searchInput = document.getElementById('header-search-input');
    const searchDropdown = document.getElementById('search-results-dropdown');
    const searchSubmitBtn = document.getElementById('search-submit-btn');

    function handleSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            searchDropdown.classList.remove('active');
            searchDropdown.innerHTML = '';
            return;
        }

        const matches = Object.values(workshopsData).filter(item => {
            return item.title.toLowerCase().includes(query) ||
                   item.teacher.toLowerCase().includes(query) ||
                   item.areaName.toLowerCase().includes(query) ||
                   item.description.toLowerCase().includes(query);
        });

        if (matches.length === 0) {
            searchDropdown.innerHTML = `
                <div style="padding: 12px 16px; font-size: 0.85rem; color: #777;">
                    No se encontraron talleres con "<strong>${query}</strong>".
                </div>
            `;
        } else {
            searchDropdown.innerHTML = matches.map(item => `
                <div class="search-result-item" data-id="${item.id}">
                    <span class="item-title">${item.title}</span>
                    <span class="item-badge">${item.areaName} • Docente: ${item.teacher}</span>
                </div>
            `).join('');

            // Eventos al hacer clic en un resultado
            searchDropdown.querySelectorAll('.search-result-item').forEach(itemEl => {
                itemEl.addEventListener('click', () => {
                    const wId = itemEl.getAttribute('data-id');
                    openWorkshopModal(wId);
                    searchDropdown.classList.remove('active');
                    searchInput.value = '';
                });
            });
        }

        searchDropdown.classList.add('active');
    }

    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) handleSearch();
        });
    }

    if (searchSubmitBtn) {
        searchSubmitBtn.addEventListener('click', handleSearch);
    }

    // Cerrar dropdown al hacer clic afuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header-search-box')) {
            if (searchDropdown) searchDropdown.classList.remove('active');
        }
    });

    /* ==========================================================================
       7. FILTROS DE TALLERES (TODOS, CERÁMICA, FOTOGRAFÍA, ETC.)
       ========================================================================== */
    const filterChips = document.querySelectorAll('.filter-chip');
    const areaCards = document.querySelectorAll('.area-card');

    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filterValue = chip.getAttribute('data-filter');

            areaCards.forEach(card => {
                const category = card.getAttribute('data-area-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================================
       8. LIGHTBOX DE GALERÍA DE RECUERDOS
       ========================================================================== */
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const photoSrc = item.getAttribute('data-photo');
            const caption = item.getAttribute('data-caption');

            lightboxImg.src = photoSrc;
            lightboxCaption.textContent = caption;

            lightboxModal.classList.add('active');
            lightboxModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        lightboxModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
    }

    /* ==========================================================================
       9. FORMULARIO DE CONTACTO
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            showToast(`¡Gracias ${name}! Tu consulta fue enviada a carteleramusto@gmail.com`, 'success');
            contactForm.reset();
        });
    }

    /* ==========================================================================
       10. MENÚ MÓVIL TOGGLE
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle-btn');
    const navContainer = document.getElementById('nav-pills-container');

    if (mobileToggle && navContainer) {
        mobileToggle.addEventListener('click', () => {
            navContainer.classList.toggle('mobile-open');
        });

        // Cerrar al clickear cualquier link
        navContainer.querySelectorAll('.nav-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                navContainer.classList.remove('mobile-open');
            });
        });
    }

    /* ==========================================================================
       11. SCROLL REVEAL & NAVEGACIÓN ACTIVA
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // Detección de sección activa para las píldoras del menú
    const sections = document.querySelectorAll('section[id]');
    const navPills = document.querySelectorAll('.nav-pill');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navPills.forEach(pill => {
                const target = pill.getAttribute('data-nav');
                if (target === currentSectionId) {
                    pill.classList.add('active');
                } else {
                    pill.classList.remove('active');
                }
            });
        }
    });

    /* ==========================================================================
       12. SISTEMA DE NOTIFICACIONES TOAST
       ========================================================================== */
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
        toast.innerHTML = `
            <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(40px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // Tecla Escape para cerrar modales
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeWorkshopModal();
            closeEnrollmentModal();
            closeSchedules();
            closeLightbox();
        }
    });

});
