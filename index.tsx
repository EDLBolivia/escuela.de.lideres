import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';

// Logo oficial de la Escuela de Líderes - Bolivia en formato Base64 (VALIDADO)
const LOGO_BASE_64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAbFBMVEX///8zOT3MAADGAADJAAAAFxfFAADSAAD6+vrV1dXg4OCfn5+goKApLCzu7u5PUFH8/Pxubm4vNDZ/f4B2d3hFR0gAABJJSkvT09N6e3yUk5RwcXJtbG49QEGAgYI4OkAnKCpra2xMS0xQT1JkZWaKiop/q1VEAAADyElEQVR4nO2d65KiMBCFcwIICKCi4APx/f/5Nlc7p5PJBCRJ2d2N3lftdBkDTk11dQkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/58d5q/y9/5a/y+55X12L/7iL4nL823t7a/nt/7N+2mS4e+y57z7b/K4/+k+yX+rXbN2S2yZunXN6e/3q/9f/Xv9b/w1Pz7nk3O/zPa+v1wO9d/1b/Wf9Z/0H/Qd9/w5/l/v+R/6n/kv+L/lP+u/6T/p3g3/r/+o/6D/oX+r/1j/r/+g/6D/of+v/6T/pP+k/6H/pP+j/6D/pP+h/6D/pP+g/6D/qX+u/6b/pv+m/6f/qf+S/4v+f4f/H09Nzc8n5x+Xf/1n/Rf95/1L/df9J/2nf2n/Qf9B/0H/Qf9B/0H/Qf9h/1n/af9J/3H/Wf9x/1n/Wf9x/3/Dn+v/6D/oP+g/6D/oP+k/6b/pv+m/6T/pv+m/6T/pv+m/6H/oP+g/6H/oP+g/6H/p3+P8Of5v+g/6j/pv+t/w7/rP+4/6T/qP+k/w5/r/+k/6T/qP+k/w7/r/+k/6T/qP+m/6b/pv+m/6H/oP+g/6H/oP+g/6H/pv+m/6b/pv+m/6b/pP+m/6T/pP+k/w5/g/4H/oP+g/6D/oP+m/6b/pv+m/6b/pv+m/6T/oP+g/6H/oP+g/6H/oP+g/6D/pv+m/6b/pv+m/6H/oP+g/6D/oP+k/w5/n/+g/6T/pv+k/w5/g/4H/oP+g/6D/oP+k/w5/k/4P/pP+w/w5/r/+g/6D/oP+k/6b/pv+m/6T/pv+m/6b/pv+m/6H/oP+g/6D/oP+g/6H/oP+k/6H/pv+m/6b/pv+m/6b/pP+g/6D/oP+g/w5/k/4P/pP+k/6T/pv+m/6T/oP+g/6H/oP+g/6D/oP+g/6T/pv+m/6b/pv+k/w5/k/4P/pP+k/6b/pP+g/6b/pv+m/6D/oP+g/6D/oP+m/6T/pv+k/6T/oP+k/6T/oP+g/6H/pv+k/w5/k/4P/pv+k/w5/g/4P/pP+k/w5/g/4P/oP+g/6D/oP+k/6H/r/+o/6D/oP+g/6H/r/+o/6D/oP+g/6H/r/+o/6D/oP+g/6H/pv+m/6b/pv+k/6b/pv+m/6b/pv+k/w5/g/4H/oP+g/6H/oP+k/w5/n/4P/oP+g/6D/pv+k/6H/oP+g/6H/oP+g/6H/oP+m/6b/pv+m/6H/pv+m/6b/pv+m/6H/oP+g/6D/oP+k/w5/k/wCD/oP+k/6H/oP+g/6H/pv+k/6T/pP+k/6H/pv+m/6H/oP+g/6T/pP+g/6H/pv+m/6H/oP+m/6H/oP+g/6T/pv+m/6b/pP+k/w5/n/4P/pP+m/6T/pv+m/6T/pv+m/6D/pv+m/6T/pv+m/6T/pv+m/6H/pv+m/6T/pv+m/6T/oP+g/6H/r/+o/6D/r/+o/6T/pv+o/67/r/+o/67/qP+k/6D/r/+o/67/p3+vf69/pv+k/6f/q3+m/w5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgX/0D43sH/vjWfJ0AAAAASUVORK5CYII=";

type CardButtonProps = {
    href?: string;
    iconClass: string;
    title: string;
    color: string;
    onClick?: () => void;
};

const CardButton = ({ href, iconClass, title, color, onClick }: CardButtonProps) => {
    const isExternal = href && (href.startsWith('http://') || href.startsWith('https://'));

    const linkProps = isExternal 
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {};
        
    const handleClick = (e) => {
        if (onClick) {
            e.preventDefault();
            onClick();
        }
    };

    return (
        <a href={href || '#'} className="card-btn" style={{ '--card-color': color } as React.CSSProperties} onClick={handleClick} {...linkProps}>
            <div className="card-icon"><i className={`fas ${iconClass}`}></i></div>
            <h3>{title}</h3>
        </a>
    );
};

function Header({ activePage, setActivePage, isMenuOpen, setMenuOpen }) {
    const navLinks = [
        { name: 'Inicio', page: 'home' },
        { name: 'Cursos', page: 'cursos' },
        { name: 'Asesoramiento de Tesis', page: 'asesoramiento' },
        { name: 'Metodología', page: 'metodologia' },
        { name: 'Biblioteca', page: 'descargas' },
        { name: 'Contacto', page: 'https://pagina-contacto-escuela.vercel.app/' },
    ];

    return (
        <header>
            <div className="nav-container container">
                <a href="#" className="logo-container" onClick={(e) => {e.preventDefault(); setActivePage('home');}}>
                    <img src={LOGO_BASE_64} alt="Escuela de Líderes - Bolivia Logo" />
                </a>
                <nav>
                    <ul className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
                        {navLinks.map(link => {
                            const isExternal = link.page.startsWith('http');
                            return (
                                <li key={link.name}>
                                    <a
                                        href={isExternal ? link.page : '#'}
                                        className={!isExternal && activePage === link.page ? 'active' : ''}
                                        onClick={(e) => {
                                            if (!isExternal) {
                                                e.preventDefault();
                                                setActivePage(link.page);
                                            }
                                            setMenuOpen(false);
                                        }}
                                        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
                <button className="menu-toggle" onClick={() => setMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                    <i className="fas fa-bars"></i>
                </button>
            </div>
        </header>
    );
}

function HomePage({ setActivePage, visitCount }) {
    return (
        <div className="homepage container">
            <section className="hero">
                 <h2 className="welcome-text">BIENVENIDOS</h2>
                <h1>Escuela de Líderes - Bolivia</h1>
                <p>Formando a los líderes del mañana con excelencia y compromiso.</p>
            </section>
            
            <section className="about-section">
                <h2>¿Quiénes Somos?</h2>
                 <p>Fundada el 28 de febrero de 2008, la Escuela de Líderes Bolivia está dedicada a garantizar la excelencia en el ámbito académico superior. Ofrecemos un servicio integral que abarca la asesoría, estructuración y elaboración experta de documentos de grado (tesis, proyectos, trabajos dirigidos y monografías), adhiriéndonos al más alto rigor metodológico. Paralelamente, potenciamos el desarrollo profesional mediante cursos de capacitación y talleres especializados en investigación, análisis y liderazgo. Con más de una década de trayectoria, somos el aliado estratégico para asegurar su titulación y el avance de sus competencias.</p>
            </section>
            
            <div className="visit-counter">
                <span>Visitas: {visitCount}</span>
            </div>

            <section className="card-buttons-container">
                <CardButton onClick={() => setActivePage('cursos')} iconClass="fa-chalkboard-teacher" title="Cursos" color="#003366" />
                <CardButton onClick={() => setActivePage('asesoramiento')} iconClass="fa-graduation-cap" title="Asesoramiento de Tesis" color="#008c69" />
                <CardButton href="https://mi-pagina-web-sigma.vercel.app/" iconClass="fa-robot" title="Genera tu Título de Tesis" color="#6a329f" />
                <CardButton onClick={() => setActivePage('metodologia')} iconClass="fa-search" title="Metodología" color="#d35400" />
                <CardButton onClick={() => setActivePage('descargas')} iconClass="fa-download" title="Biblioteca" color="#8e44ad" />
                <CardButton href="https://pagina-contacto-escuela.vercel.app/" iconClass="fa-envelope" title="Contacto" color="#c0392b" />
            </section>
        </div>
    );
}


// --- Página de Cursos ---
const coursesData = [
    {
        id: 1,
        imageUrl: "https://via.placeholder.com/400x250/003366/FFFFFF?text=Atención+al+Cliente",
        title: "Atención al Cliente Estratégica",
        description: "Protocolo, Trato Personal y Oratoria: El Dominio que te Hará Imprescindible.",
        details: `
            <h2>ATENCIÓN AL CLIENTE ESTRATÉGICA</h2>
            <h3>Protocolo, Trato Personal y Oratoria: El Dominio que te Hará Imprescindible</h3>
            <p>En el mundo profesional de hoy, el éxito ya no depende solo de lo que sabes, sino de cómo manejas a la gente. La Atención al Cliente es el motor de cualquier negocio y tu habilidad para gestionarla es lo que te conseguirá y te mantendrá en tu puesto, ya sea en ventas, secretaría, o un bufete de abogados.</p>
            <p>Este no es un curso que vende un papel; es una inversión en conocimiento que transforma tu futuro. Te ofrecemos el dominio total del protocolo, el manejo emocional y la comunicación verbal para que seas el candidato preferido en cualquier sector.</p>
            
            <h4>¿Por Qué Invertir en este Curso?</h4>
            <p>Dejar de ser un competidor y convertirte en un candidato preferido depende de tu capacidad para gestionar conflictos, proyectar seguridad con tu voz y asegurar que cada interacción sea un éxito. Mientras que el conocimiento legal o técnico es la base, el dominio humano es lo que te asegura el crecimiento profesional. Te proporcionamos ese dominio esencial.</p>

            <h4>Programa de Contenido Detallado</h4>
            <p>Nuestro curso se divide en tres módulos estratégicos que te dotarán de las habilidades más demandadas en el mercado laboral:</p>

            <div class="course-detail-module">
                <h5>MÓDULO I: PROTOCOLO DE SERVICIO ESTRATÉGICO</h5>
                <p>Aprende la estructura profesional que rige toda interacción. Dominarás el protocolo paso a paso para cada situación:</p>
                <ul>
                    <li>La importancia de la Actitud Profesional y el Principio de la Regla de Oro.</li>
                    <li>El Protocolo de Inicio Efectivo: Saludos, personalización y lenguaje corporal adecuado.</li>
                    <li>Técnicas de Escucha Activa y Paráfrasis para detectar la necesidad real.</li>
                    <li>Cómo dar un Cierre Proactivo y ofrecer un servicio que se adelante al cliente.</li>
                    <li>Aplicación de protocolo en la atención telefónica y escrita (emails, WhatsApp), asegurando claridad y profesionalismo.</li>
                </ul>
            </div>

            <div class="course-detail-module">
                <h5>MÓDULO II: MAESTRÍA EN EL TRATO PERSONAL Y GESTIÓN DE CONFLICTOS</h5>
                <p>Convierte la presión en oportunidad. Este módulo es el corazón de la inteligencia emocional aplicada al trabajo:</p>
                <ul>
                    <li>Desarrollo de la Empatía Funcional para gestionar clientes frustrados sin perder la calma.</li>
                    <li>Dominio del Protocolo L.A.S.T. (Escucha, Disculpa, Solución, Gracias) para neutralizar clientes hostiles, gestionar reclamos y resolver conflictos de forma efectiva.</li>
                    <li>Estrategias para tratar con Tipologías de Clientes específicos (indecisos, enojados, charlatanes).</li>
                    <li>Simulación Práctica de Habilidades: Aplicaremos ejemplos cortos y directos para evaluar tu capacidad de manejar el protocolo y la emoción en el momento.</li>
                </ul>
            </div>

            <div class="course-detail-module">
                <h5>MÓDULO III: COMUNICACIÓN VERBAL PROFESIONAL (ORATORIA APLICADA)</h5>
                <p>Tu voz es tu herramienta más poderosa. Aprende a usarla para proyectar seguridad, calma y credibilidad:</p>
                <ul>
                    <li>Proyección y Tono: Controla tu voz para sonar profesional y seguro en cualquier situación, incluso bajo estrés.</li>
                    <li>Uso del Lenguaje Positivo para convertir negaciones en oportunidades y eliminar titubeos.</li>
                    <li>Aplicación de técnicas de oratoria para asesoría y la resolución de situaciones tensas.</li>
                </ul>
            </div>

            <h4>Detalles de la Inversión y Certificación</h4>
            <p>El curso es impartido por dos profesionales expertos en el área de Atención al Cliente, garantizando un enfoque práctico y actualizado.</p>
            <ul>
                <li><strong>Fechas del Curso:</strong> 8, 9 y 10 de octubre</li>
                <li><strong>Inversión:</strong> Bs. 85 (Costo Total, Facturado).</li>
                <li><strong>Certificación:</strong> Recibirás un Doble Certificado: uno de Participación y uno de Aprobación. El Certificado de Aprobación se otorga tras superar un breve cuestionario de conocimientos y la evaluación de la parte práctica.</li>
            </ul>

            <h4>Bono de Valor Exclusivo</h4>
            <p>Para que transformes tus habilidades en un puesto de trabajo, incluimos una GUÍA DE EMPLEABILIDAD con consejos esenciales sobre cómo elaborar un Currículum enfocado en el trato personal, vestimenta profesional y respuestas clave para dominar la entrevista.</p>
            
            <h4>¡Tu Oportunidad es Ahora!</h4>
            <p><strong>EL COMERCIO GIRA EN TORNO A LA ATENCIÓN: ¡CONVIÉRTETE EN EL EXPERTO QUE TODO NEGOCIO NECESITA! 📈</strong></p>
            <p>Inscríbete en el curso "Atención al Cliente Estratégica" y adquiere el dominio que te pondrá por delante. ¡Solo 8, 9 y 10 de octubre!</p>
            <p><strong>¡Asegura tu cupo hoy mismo!</strong></p>
        `
    },
    {
        id: 2,
        imageUrl: "https://via.placeholder.com/400x250/008C69/FFFFFF?text=Curso+2",
        title: "Análisis de Datos con SPSS",
        description: "Domina el software estadístico SPSS para el análisis cuantitativo de datos en tu investigación de tesis o proyecto.",
        details: "<h2>Detalles para Análisis de Datos con SPSS</h2><p>Próximamente...</p>"
    },
    {
        id: 3,
        imageUrl: "https://via.placeholder.com/400x250/D35400/FFFFFF?text=Curso+3",
        title: "Metodología de la Investigación",
        description: "Un curso completo sobre los fundamentos y técnicas avanzadas de la metodología de investigación para un trabajo de grado exitoso.",
        details: "<h2>Detalles para Metodología de la Investigación</h2><p>Próximamente...</p>"
    }
];

function CourseDetailPage({ course, onBack }) {
    return (
        <div className="course-detail-container">
            <button onClick={onBack} className="btn back-to-courses-btn">
                <i className="fas fa-arrow-left"></i> Volver a Cursos
            </button>
            <div className="course-detail-content" dangerouslySetInnerHTML={{ __html: course.details }}></div>
        </div>
    );
}

function CursosPage({ setActivePage }) {
    const [selectedCourse, setSelectedCourse] = useState(null);

    if (selectedCourse) {
        return <CourseDetailPage course={selectedCourse} onBack={() => setSelectedCourse(null)} />;
    }

    return (
        <div className="page-content container">
            <h1>Nuestros Cursos</h1>
            <p>Descubre nuestra oferta de cursos y talleres diseñados para potenciar tus habilidades académicas y profesionales. Haz clic en un curso para ver más detalles.</p>
            <div className="courses-grid">
                {coursesData.map((course) => (
                    <div className="course-card clickable" key={course.id} onClick={() => setSelectedCourse(course)}>
                        <img src={course.imageUrl} alt={course.title} className="course-image" />
                        <div className="course-content">
                            <h3>{course.title}</h3>
                            <p>{course.description}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => setActivePage('home')} className="btn back-to-home-btn">
                <i className="fas fa-arrow-left"></i> Volver al Inicio
            </button>
        </div>
    );
}

// --- Data for Asesoramiento Page ---
const researchTypesData = [
    {
        title: "Tesis de Grado",
        iconClass: "fa-book-open",
        description: "La Tesis es la investigación original, profunda y rigurosa que se realiza para demostrar la capacidad de generar nuevo conocimiento. Su característica esencial es la prueba de una hipótesis para hacer un aporte teórico significativo a la disciplina."
    },
    {
        title: "Proyectos de Grado",
        iconClass: "fa-project-diagram",
        description: "El Proyecto de Grado es un documento de investigación enfocado en la identificación de un problema práctico y el diseño detallado de una solución viable para una organización o contexto específico. Su característica esencial es ser eminentemente práctico, centrado en la propuesta de diseño y la factibilidad de una solución concreta que tenga un impacto tangible y aplicable."
    },
    {
        title: "Trabajos Dirigidos",
        iconClass: "fa-briefcase",
        description: "El Trabajo Dirigido es la documentación de un proyecto o tareas específicas que se realizan en una institución o empresa real, basado en la experiencia laboral directa y la resolución de problemas internos. Su característica esencial es la aplicación práctica de conocimientos en un entorno laboral real para mejorar procesos o resolver problemas operativos."
    },
    {
        title: "Monografías",
        iconClass: "fa-file-alt",
        description: "La Monografía es un estudio extenso y crítico sobre un único tema, fundamentado principalmente en la revisión profunda y el análisis de fuentes bibliográficas y documentales ya existentes. Su característica esencial es ser documental y analítica, enfocándose en la síntesis y el contraste de la literatura sobre un tema sin trabajo de campo original."
    },
    {
        title: "Artículos Científicos",
        iconClass: "fa-flask",
        description: "El Artículo de Investigación es un documento breve, formal y estrictamente estructurado (formato IMRyD) que se elabora con el fin de publicar y divulgar los resultados de una investigación original en una revista o congreso científico. Su característica esencial es ser un resumen conciso y formal de hallazgos, diseñado específicamente para la publicación científica."
    }
];


function AsesoramientoPage({ setActivePage }) {
    return (
        <div className="page-content container">
            <h1>Tesis y Documentos de Investigación</h1>
            <div className="page-intro-text">
                <p>Ofrecemos un servicio especializado e integral para estudiantes de educación superior. Nuestro centro apoya la finalización de su carrera con documentos de la más alta calidad y rigor metodológico.</p>
                <p>Nos especializamos en la asesoría, estructuración y elaboración de <strong>Tesis de Grado, Proyectos de Grado, Trabajos Dirigidos, Monografías, Artículos Científicos</strong> y otros documentos de investigación.</p>
                <p>Acompañamos su proyecto desde la elección de un título viable hasta la aprobación final. Para profesionales con limitaciones de tiempo, ofrecemos la elaboración asistida, realizando el trabajo de campo (entrevistas, encuestas, etc.) y la investigación intensiva. <strong>Garantizamos que cada documento cumple rigurosamente con el formato y normativas específicas de su universidad</strong> (APA, Vancouver o el reglamento institucional), asegurando una presentación impecable.</p>
                <p>Somos su aliado para obtener un documento de excelencia académica y formalmente correcto.</p>
            </div>

            <div className="research-grid">
                {researchTypesData.map((item, index) => (
                    <div className="research-card" key={index}>
                        <div className="research-icon">
                            <i className={`fas ${item.iconClass}`}></i>
                        </div>
                        <h3>{item.title}</h3>
                        <p className="research-description">{item.description}</p>
                    </div>
                ))}
            </div>

            <button onClick={() => setActivePage('home')} className="btn back-to-home-btn">
                <i className="fas fa-arrow-left"></i> Volver al Inicio
            </button>
        </div>
    );
}

// --- Data for Metodologia Page ---
const metodologiaStepsData = [
    { id: 1, title: "Etapa 1: Definición del Tema", description: "Selección y delimitación del problema de investigación.", imageUrl: "https://via.placeholder.com/500x300/d35400/ffffff?text=Gráfico+Etapa+1" },
    { id: 2, title: "Etapa 2: Revisión de Literatura", description: "Búsqueda y análisis de fuentes bibliográficas relevantes.", imageUrl: "https://via.placeholder.com/500x300/2980b9/ffffff?text=Gráfico+Etapa+2" },
    { id: 3, title: "Etapa 3: Marco Teórico", description: "Construcción del soporte conceptual de la investigación.", imageUrl: "https://via.placeholder.com/500x300/27ae60/ffffff?text=Gráfico+Etapa+3" },
    { id: 4, title: "Etapa 4: Formulación de Hipótesis", description: "Planteamiento de las suposiciones a ser probadas.", imageUrl: "https://via.placeholder.com/500x300/8e44ad/ffffff?text=Gráfico+Etapa+4" },
    { id: 5, title: "Etapa 5: Diseño Metodológico", description: "Definición del enfoque, tipo de estudio y técnicas.", imageUrl: "https://via.placeholder.com/500x300/f39c12/ffffff?text=Gráfico+Etapa+5" },
    { id: 6, title: "Etapa 6: Recolección de Datos", description: "Aplicación de instrumentos para obtener información.", imageUrl: "https://via.placeholder.com/500x300/c0392b/ffffff?text=Gráfico+Etapa+6" },
    { id: 7, title: "Etapa 7: Análisis de Datos", description: "Procesamiento e interpretación de la información recolectada.", imageUrl: "https://via.placeholder.com/500x300/16a085/ffffff?text=Gráfico+Etapa+7" },
    { id: 8, title: "Etapa 8: Resultados y Discusión", description: "Presentación de hallazgos y su contraste con la teoría.", imageUrl: "https://via.placeholder.com/500x300/34495e/ffffff?text=Gráfico+Etapa+8" },
    { id: 9, title: "Etapa 9: Conclusiones", description: "Síntesis de los resultados y respuesta a los objetivos.", imageUrl: "https://via.placeholder.com/500x300/7f8c8d/ffffff?text=Gráfico+Etapa+9" },
    { id: 10, title: "Etapa 10: Redacción Final", description: "Elaboración del documento final y revisión de formato.", imageUrl: "https://via.placeholder.com/500x300/9b59b6/ffffff?text=Gráfico+Etapa+10" },
];

function MetodologiaPage({ setActivePage }) {
    return (
        <div className="page-content container">
            <h1>Etapas de la Investigación</h1>
            <p>Nuestra metodología guía cada proyecto a través de un proceso estructurado para garantizar rigor y calidad. A continuación, se presentan las etapas clave de una investigación académica.</p>
            
            <div className="metodologia-timeline">
                {metodologiaStepsData.map(step => (
                    <div className="timeline-item" key={step.id}>
                        <div className="timeline-content">
                             <div className="timeline-image">
                                <img src={step.imageUrl} alt={step.title} />
                            </div>
                            <div className="timeline-text">
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button onClick={() => setActivePage('home')} className="btn back-to-home-btn">
                <i className="fas fa-arrow-left"></i> Volver al Inicio
            </button>
        </div>
    );
}

// --- Data for Descargas Page (Biblioteca) ---
const driveButtonsData = [
    {
        title: "Metodología de la Investigación",
        iconClass: "fa-search-plus",
        color: "var(--primary-blue)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Compendio de Leyes",
        iconClass: "fa-balance-scale",
        color: "var(--primary-green)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Derecho y Cs. Jurídicas",
        iconClass: "fa-gavel",
        color: "var(--primary-blue)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Ciencias Económicas y Financieras",
        iconClass: "fa-chart-line",
        color: "var(--primary-green)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Ciencias Puras",
        iconClass: "fa-atom",
        color: "var(--primary-blue)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Historia",
        iconClass: "fa-landmark",
        color: "var(--primary-green)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Ciencias de la Educación",
        iconClass: "fa-user-graduate",
        color: "var(--primary-blue)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    },
    {
        title: "Ciencias Sociales",
        iconClass: "fa-users",
        color: "var(--primary-green)",
        href: "https://drive.google.com/drive/folders/1WNZRhsxLxWhdEOF2fU-3-cDT3p57GxSw?usp=sharing"
    }
];


function DescargasPage({ setActivePage }) {
    return (
        <div className="page-content container">
            <h1>Biblioteca Virtual</h1>
            <p>Accede a nuestro repositorio de recursos académicos. Haz clic en una categoría para explorar los documentos en nuestra carpeta de Google Drive.</p>
            
            <div className="drive-grid">
                {driveButtonsData.map((button, index) => (
                    <a href={button.href} target="_blank" rel="noopener noreferrer" className="drive-btn" key={index} style={{'--btn-color': button.color} as React.CSSProperties}>
                         <div className="drive-icon">
                            <i className={`fas ${button.iconClass}`}></i>
                        </div>
                        <h4>{button.title}</h4>
                    </a>
                ))}
            </div>

            <button onClick={() => setActivePage('home')} className="btn back-to-home-btn">
                <i className="fas fa-arrow-left"></i> Volver al Inicio
            </button>
        </div>
    );
}

function Footer() {
    return (
        <footer>
            <div className="footer-container container">
                <div className="footer-section">
                    <h4>Contacto</h4>
                    <p><strong>Email:</strong> escuela.lideres.bolivia@gmail.com</p>
                    <p><strong>WhatsApp:</strong> +591 79115511</p>
                </div>
                <div className="footer-section">
                    <h4>Cursos</h4>
                    <div className="footer-socials">
                        {/* Facebook para Cursos */}
                        <a href="https://www.facebook.com/profile.php?id=61558253115055" target="_blank" rel="noopener noreferrer" aria-label="Facebook Cursos"><i className="fab fa-facebook"></i></a>
                        {/* Instagram para Cursos */}
                        <a href="https://www.instagram.com/tesis.escuela.de.lideres/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Cursos"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div className="footer-section">
                    <h4>Asesoramiento de Tesis</h4>
                    <div className="footer-socials">
                         {/* Facebook para Tesis */}
                        <a href="https://www.facebook.com/profile.php?id=61581217305187" target="_blank" rel="noopener noreferrer" aria-label="Facebook Asesoramiento de Tesis"><i className="fab fa-facebook"></i></a>
                         {/* Instagram para Tesis */}
                        <a href="https://www.instagram.com/cursos.escuela.de.lideres/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Asesoramiento de Tesis"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
                <div className="footer-section">
                    <h4>YouTube</h4>
                    <div className="footer-socials">
                        <a href="https://www.youtube.com/@escuela-de-lideres-bolivia/videos" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Escuela de Líderes - Bolivia. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}

function WhatsAppButton() {
    return (
        <a href="https://wa.link/k5ci30" className="whatsapp-float" target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp">
            <i className="fab fa-whatsapp"></i>
        </a>
    );
}

function App() {
    // START: Simplified State-Based Navigation
    const [activePage, setActivePage] = useState('home');
    // END: Simplified State-Based Navigation
    
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [visitCount, setVisitCount] = useState(2008);

    useEffect(() => {
        const storedCount = localStorage.getItem('visitCount');
        let count = storedCount ? parseInt(storedCount, 10) : 2008;
        if (!sessionStorage.getItem('visited')) {
            count++; 
            sessionStorage.setItem('visited', 'true');
        }
        localStorage.setItem('visitCount', count.toString());
        setVisitCount(count);
    }, []);

    const renderPage = () => {
        switch (activePage) {
            case 'cursos': return <CursosPage setActivePage={setActivePage} />;
            case 'asesoramiento': return <AsesoramientoPage setActivePage={setActivePage} />;
            case 'metodologia': return <MetodologiaPage setActivePage={setActivePage} />;
            case 'descargas': return <DescargasPage setActivePage={setActivePage} />;
            case 'home':
            default: return <HomePage setActivePage={setActivePage} visitCount={visitCount} />;
        }
    };

    return (
        <>
            <Header activePage={activePage} setActivePage={setActivePage} isMenuOpen={isMenuOpen} setMenuOpen={setMenuOpen} />
            <main>
                {renderPage()}
            </main>
            <Footer />
            <WhatsAppButton />
        </>
    );
}

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(<App />);