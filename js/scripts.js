/**
 * Main Application Script
 * Handles all interactive functionality for PIN-P ENTERPRISE
 */

(() => {
    'use strict';

    // ===== LOADING SCREEN =====
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');

    if (loadingScreen) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                }, 300);
            }
            loadingProgress.style.width = progress + '%';
        }, 200);
    }

    // ===== ACTIVE NAVIGATION =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a[data-section]');

    const updateActiveNav = () => {
        let current = 'home';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    };

    window.addEventListener('scroll', updateActiveNav);
    window.addEventListener('load', updateActiveNav);

    // ===== PRINT ORDER FORM =====
    const orderForm = document.getElementById('printOrderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const quantity = document.getElementById('quantity').value;
            const description = document.getElementById('description').value.trim();

            if (!name || !phone || !service || !quantity) {
                alert('Please fill in all required fields.');
                return;
            }

            const ref = 'ORD-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');

            const orders = JSON.parse(localStorage.getItem('pinp-orders') || '[]');
            orders.push({
                id: ref,
                customer: name,
                phone: phone,
                service: service,
                quantity: parseInt(quantity),
                description: description,
                status: 'pending',
                date: new Date().toISOString().split('T')[0]
            });
            localStorage.setItem('pinp-orders', JSON.stringify(orders));

            document.getElementById('orderRef').textContent = ref;
            orderForm.style.display = 'none';
            document.getElementById('orderConfirmation').style.display = 'block';
        });
    }

    window.resetOrderForm = function() {
        if (orderForm) {
            orderForm.reset();
            orderForm.style.display = 'flex';
            document.getElementById('orderConfirmation').style.display = 'none';
        }
    };

    // ===== CV GENERATOR =====
    window.generateCV = function() {
        const name = document.getElementById('cvName').value || 'John Doe';
        const email = document.getElementById('cvEmail').value || 'john@example.com';
        const phone = document.getElementById('cvPhone').value || '0551234567';
        const summary = document.getElementById('cvSummary').value || 'Write a brief professional summary...';
        const education = document.getElementById('cvEducation').value || 'Degree, Institution, Year';
        const experience = document.getElementById('cvExperience').value || 'Job Title, Company, Years';
        const skills = document.getElementById('cvSkills').value || 'Photoshop, Design, Printing';

        document.getElementById('previewName').textContent = name;
        document.getElementById('previewEmail').textContent = email;
        document.getElementById('previewPhone').textContent = phone;
        document.getElementById('previewSummary').textContent = summary;
        document.getElementById('previewEducation').textContent = education;
        document.getElementById('previewExperience').textContent = experience;
        document.getElementById('previewSkills').textContent = skills;

        // Save CV data
        const cvs = JSON.parse(localStorage.getItem('pinp-cvs') || '[]');
        cvs.push({
            name: name,
            email: email,
            phone: phone,
            summary: summary,
            education: education,
            experience: experience,
            skills: skills,
            createdAt: new Date().toISOString().split('T')[0]
        });
        localStorage.setItem('pinp-cvs', JSON.stringify(cvs));

        // Show success message
        alert('CV generated successfully! Check the preview on the right.');
    };

    // ===== RESULTS CHECKER =====
    const resultsData = [
        { reference: 'RES-001', name: 'Akwasi Asante', program: 'BSc Computer Science', status: 'Published', date: '2026-01-10' },
        { reference: 'RES-002', name: 'Adwoa Nkrumah', program: 'BSc Business Admin', status: 'Pending', date: '2026-01-18' },
        { reference: 'RES-003', name: 'Kofi Mensah', program: 'BSc Engineering', status: 'Published', date: '2026-01-22' }
    ];

    window.checkResults = function() {
        const reference = document.getElementById('resultReference').value.trim().toUpperCase();
        const display = document.getElementById('resultDisplay');
        const notFound = document.getElementById('resultNotFound');

        if (!reference) {
            alert('Please enter a reference number.');
            return;
        }

        const result = resultsData.find(r => r.reference === reference);

        if (result) {
            document.getElementById('resultRef').textContent = result.reference;
            document.getElementById('resultName').textContent = result.name;
            document.getElementById('resultProgram').textContent = result.program;
            document.getElementById('resultDate').textContent = result.date;

            const statusEl = document.getElementById('resultStatus');
            statusEl.textContent = result.status;
            statusEl.style.color = result.status === 'Published' ? 'var(--success)' : 'var(--warning)';

            display.style.display = 'block';
            notFound.style.display = 'none';
        } else {
            display.style.display = 'none';
            notFound.style.display = 'block';
        }
    };

    // Enter key for results checker
    document.getElementById('resultReference')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            window.checkResults();
        }
    });

    // ===== APPOINTMENT FORM =====
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('appName').value.trim();
            const phone = document.getElementById('appPhone').value.trim();
            const service = document.getElementById('appService').value;
            const date = document.getElementById('appDate').value;
            const time = document.getElementById('appTime').value;

            if (!name || !phone || !service || !date || !time) {
                alert('Please fill in all required fields.');
                return;
            }

            const appointments = JSON.parse(localStorage.getItem('pinp-appointments') || '[]');
            appointments.push({
                id: 'APP-' + new Date().getFullYear() + '-' + String(appointments.length + 1).padStart(3, '0'),
                name: name,
                phone: phone,
                service: service,
                date: date,
                time: time,
                status: 'pending',
                createdAt: new Date().toISOString()
            });
            localStorage.setItem('pinp-appointments', JSON.stringify(appointments));

            appointmentForm.style.display = 'none';
            document.getElementById('appointmentConfirmation').style.display = 'block';
        });
    }

    window.resetAppointmentForm = function() {
        if (appointmentForm) {
            appointmentForm.reset();
            appointmentForm.style.display = 'flex';
            document.getElementById('appointmentConfirmation').style.display = 'none';
        }
    };

    // ===== SMOOTH SCROLL FOR NAV LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });

    // ===== MOBILE MENU =====
    const mobileToggle = document.getElementById('mobileToggle');
    const nav = document.querySelector('.nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            nav.classList.toggle('open');
            document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                nav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ===== CONSOLE BRANDING =====
    console.log('%c PIN-P ENTERPRISE ', 'background:#003B87;color:#fff;font-size:24px;font-weight:bold;padding:12px 20px;border-radius:6px;font-family:DELTHA,Poppins,sans-serif;');
    console.log('%c Premium Printing & Design Solutions ', 'color:#003B87;font-size:16px;font-weight:500;');
    console.log('%c 🚀 Built with precision and excellence ', 'color:#4a5568;font-size:13px;');

})();