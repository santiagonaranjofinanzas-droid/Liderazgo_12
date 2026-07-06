document.addEventListener("DOMContentLoaded", () => {
    // 1. Scroll animations using IntersectionObserver
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 2. Accordion interaction for interactive ladder of crisis plan importance
    const ladderHeaders = document.querySelectorAll(".ladder-header");
    ladderHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const step = header.parentElement;
            const isActive = step.classList.contains("active-step");
            
            // Toggle active class on clicked step
            if (isActive) {
                step.classList.remove("active-step");
            } else {
                // Remove active class from all other steps first
                document.querySelectorAll(".ladder-step").forEach(s => {
                    s.classList.remove("active-step");
                });
                step.classList.add("active-step");
            }
        });
    });

    // 3. Tab switcher for LEGO case phases
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.dataset.tab;
            
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove("active-tab"));
            tabContents.forEach(c => c.classList.remove("active-content"));
            
            // Add active classes
            btn.classList.add("active-tab");
            const targetContent = document.getElementById(targetId);
            if (targetContent) {
                targetContent.classList.add("active-content");
            }
        });
    });

    // 4. Interactive Risk Matrix Data & Event Handling
    const riskData = {
        '1-5': {
            title: "Desastres Naturales o Sismos",
            level: "medium",
            probText: "1 (Raro)",
            impText: "5 (Catastrófico)",
            desc: "Terremotos o inundaciones graves que afectan físicamente la infraestructura. La probabilidad histórica es baja en áreas no de alto riesgo, pero sus consecuencias pueden detener por completo la operación de la empresa.",
            mitigation: "Seguros contra desastres, infraestructura física sismorresistente, copias de seguridad en la nube y protocolos de evacuación claros."
        },
        '2-4': {
            title: "Incumplimiento Legal o Regulatorio",
            level: "medium",
            probText: "2 (Improbable)",
            impText: "4 (Mayor)",
            desc: "Infracciones involuntarias a leyes locales, tributarias o sanitarias. Puede acarrear multas severas, clausuras temporales o demandas que debiliten la solidez económica de la organización.",
            mitigation: "Auditorías de cumplimiento normativo anuales, capacitación al departamento legal y canales de consulta técnica con reguladores."
        },
        '3-3': {
            title: "Fuga de Información Confidencial",
            level: "medium",
            probText: "3 (Posible)",
            impText: "3 (Moderado)",
            desc: "Filtración accidental o robo de datos internos no estratégicos de la empresa o datos de clientes. Impacta la credibilidad interna y externa temporalmente.",
            mitigation: "Cifrado de datos, control estricto de accesos lógicos y firmas de acuerdos de confidencialidad (NDA) con contratistas."
        },
        '3-4': {
            title: "Ciberataque de Ransomware",
            level: "high",
            probText: "3 (Posible)",
            impText: "4 (Mayor)",
            desc: "Hackeo de sistemas centrales mediante malware para encriptar la contabilidad, ventas y datos operativos, exigiendo un rescate para liberarlos y paralizando el negocio.",
            mitigation: "Copias de seguridad ('backups') diarias desconectadas de la red, firewall de última generación, autenticación de doble factor (2FA) y simulacros de ciberseguridad."
        },
        '4-3': {
            title: "Interrupción de la Cadena de Suministro",
            level: "medium",
            probText: "4 (Probable)",
            impText: "3 (Moderado)",
            desc: "Retrasos recurrentes o quiebras repentinas de proveedores clave de insumos o servicios críticos de logística. Provoca demoras directas en el servicio a clientes.",
            mitigation: "Contratos de suministro con múltiples proveedores alternativos, stock de seguridad mínimo y monitoreo financiero de proveedores clave."
        },
        '4-4': {
            title: "Crisis de Reputación en Redes Sociales",
            level: "high",
            probText: "4 (Probable)",
            impText: "4 (Mayor)",
            desc: "Campaña de desprestigio viral derivada de un error de servicio al cliente, fallas en productos o declaraciones desafortunadas de directivos. Afecta directamente las ventas y el valor de marca.",
            mitigation: "Manual de manejo de crisis en redes sociales, monitoreo de marca activo de 24 horas y voceros oficiales entrenados en relaciones públicas."
        }
    };

    const matrixCells = document.querySelectorAll(".matrix-cell");
    const detailsCard = document.getElementById("risk-details-card");
    const detTitle = document.getElementById("det-title");
    const detStatus = document.getElementById("det-status");
    const detDesc = document.getElementById("det-desc");
    const detMitigation = document.getElementById("det-mitigation");
    const detProb = document.getElementById("det-prob");
    const detImp = document.getElementById("det-imp");

    matrixCells.forEach(cell => {
        cell.addEventListener("click", () => {
            const coord = cell.dataset.coord;
            const data = riskData[coord];
            
            // Remove active highlight from all cells
            matrixCells.forEach(c => c.classList.remove("active-cell"));
            
            if (data) {
                // Highlight current cell
                cell.classList.add("active-cell");
                
                // Update card contents
                detTitle.textContent = data.title;
                detDesc.textContent = data.desc;
                detMitigation.textContent = data.mitigation;
                detProb.textContent = data.probText;
                detImp.textContent = data.impText;
                
                // Update badge and card classes based on risk level
                detailsCard.className = `risk-details-card risk-level-${data.level}`;
                
                detStatus.textContent = data.level === "high" ? "Riesgo Alto" : "Riesgo Medio";
                detStatus.className = `risk-badge-status badge-${data.level}`;
            } else {
                // Default state for non-mapped cells
                const parts = coord.split('-');
                const pVal = parts[0];
                const iVal = parts[1];
                const score = parseInt(pVal) * parseInt(iVal);
                let level = "low";
                let statusText = "Riesgo Bajo";
                
                if (score >= 15) {
                    level = "high";
                    statusText = "Riesgo Alto";
                } else if (score >= 5) {
                    level = "medium";
                    statusText = "Riesgo Medio";
                }
                
                detTitle.textContent = `Cuadrante P:${pVal} × I:${iVal} (Puntaje: ${score})`;
                detDesc.textContent = "Este cuadrante representa una zona de riesgo sin incidentes específicos predefinidos en nuestro análisis actual. Sin embargo, su severidad general se rige por las directrices de mitigación del plan maestro corporativo.";
                detMitigation.textContent = score >= 15 ? "Monitorear continuamente y preparar plan de contingencia inmediato." : "Seguimiento periódico en reuniones de revisión de riesgos trimestrales.";
                detProb.textContent = `${pVal} / 5`;
                detImp.textContent = `${iVal} / 5`;
                
                detailsCard.className = `risk-details-card risk-level-${level}`;
                detStatus.textContent = statusText;
                detStatus.className = `risk-badge-status badge-${level}`;
            }
        });
    });
});
