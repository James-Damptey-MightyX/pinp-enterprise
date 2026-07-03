/**
 * Admin Dashboard
 * Handles all admin functionality including auth check, data management, and UI interactions
 */

(() => {
    'use strict';

    // ===== AUTH CHECK =====
    const checkAuth = () => {
        const auth = localStorage.getItem('pinp-admin-auth');
        if (auth !== 'true') {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    };

    if (!checkAuth()) return;

    // ===== DOM REFS =====
    const sections = {
        dashboard: document.getElementById('section-dashboard'),
        orders: document.getElementById('section-orders'),
        appointments: document.getElementById('section-appointments'),
        cvs: document.getElementById('section-cvs'),
        results: document.getElementById('section-results'),
        settings: document.getElementById('section-settings')
    };

    const navLinks = document.querySelectorAll('.sidebar-nav a');
    const pageTitle = document.getElementById('pageTitle');
    const logoutBtn = document.getElementById('logoutBtn');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('adminSidebar');

    // ===== DATA STORE =====
    const DB = {
        getOrders: () => JSON.parse(localStorage.getItem('pinp-orders') || '[]'),
        setOrders: (data) => localStorage.setItem('pinp-orders', JSON.stringify(data)),
        getAppointments: () => JSON.parse(localStorage.getItem('pinp-appointments') || '[]'),
        setAppointments: (data) => localStorage.setItem('pinp-appointments', JSON.stringify(data)),
        getCVs: () => JSON.parse(localStorage.getItem('pinp-cvs') || '[]'),
        setCVs: (data) => localStorage.setItem('pinp-cvs', JSON.stringify(data)),
        getResults: () => JSON.parse(localStorage.getItem('pinp-results') || '[]'),
        setResults: (data) => localStorage.setItem('pinp-results', JSON.stringify(data))
    };

    // ===== SEED DATA =====
    const seedData = () => {
        // Seed orders
        if (!localStorage.getItem('pinp-orders')) {
            const orders = [
                { id: 'ORD-2026-001', customer: 'John Mensah', phone: '0551234567', service: 'T-Shirt Printing', quantity: 50, status: 'completed', date: '2026-01-15' },
                { id: 'ORD-2026-002', customer: 'Ama Serwaa', phone: '0209876543', service: 'Banner Printing', quantity: 5, status: 'processing', date: '2026-01-20' },
                { id: 'ORD-2026-003', customer: 'Kwame Asare', phone: '0245678901', service: 'Business Cards', quantity: 100, status: 'pending', date: '2026-01-22' }
            ];
            DB.setOrders(orders);
        }

        // Seed appointments
        if (!localStorage.getItem('pinp-appointments')) {
            const appointments = [
                { id: 'APP-2026-001', name: 'Esi Amoah', phone: '0559876543', service: 'Printing', date: '2026-01-25', time: '10:00', status: 'confirmed' },
                { id: 'APP-2026-002', name: 'Kofi Tetteh', phone: '0201234567', service: 'Book Binding', date: '2026-01-26', time: '14:30', status: 'pending' }
            ];
            DB.setAppointments(appointments);
        }

        // Seed results
        if (!localStorage.getItem('pinp-results')) {
            const results = [
                { reference: 'RES-001', name: 'Akwasi Asante', program: 'BSc Computer Science', status: 'Published', date: '2026-01-10' },
                { reference: 'RES-002', name: 'Adwoa Nkrumah', program: 'BSc Business Admin', status: 'Pending', date: '2026-01-18' }
            ];
            DB.setResults(results);
        }
    };

    seedData();

    // ===== NAVIGATION =====
    const navigateTo = (section) => {
        // Update sections
        Object.keys(sections).forEach(key => {
            sections[key].classList.toggle('active', key === section);
        });

        // Update nav links
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === section);
        });

        // Update title
        const titles = {
            dashboard: 'Dashboard',
            orders: 'Orders Management',
            appointments: 'Appointments',
            cvs: 'CV Templates',
            results: 'Results Management',
            settings: 'Settings'
        };
        pageTitle.textContent = titles[section] || 'Dashboard';

        // Close mobile sidebar
        closeSidebar();
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navigateTo(section);
        });
    });

    // ===== SIDEBAR =====
    const closeSidebar = () => {
        sidebar.classList.remove('open');
        const overlay = document.querySelector('.sidebar-overlay');
        if (overlay) overlay.remove();
    };

    const openSidebar = () => {
        sidebar.classList.add('open');
        const overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay show';
        overlay.addEventListener('click', closeSidebar);
        document.body.appendChild(overlay);
    };

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            if (sidebar.classList.contains('open')) {
                closeSidebar();
            } else {
                openSidebar();
            }
        });
    }

    // ===== LOGOUT =====
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('pinp-admin-auth');
                localStorage.removeItem('pinp-admin-user');
                window.location.href = 'login.html';
            }
        });
    }

    // ===== RENDER FUNCTIONS =====

    // Render Orders
    const renderOrders = () => {
        const orders = DB.getOrders();
        const tbody = document.getElementById('ordersBody');
        const count = document.getElementById('orderCount');
        const recentBody = document.getElementById('recentOrdersBody');

        if (count) count.textContent = orders.length;

        if (!orders.length) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">No orders found</td></tr>`;
            if (recentBody) recentBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No orders yet</td></tr>`;
            return;
        }

        // All orders
        tbody.innerHTML = orders.map(o => `
            <tr>
                <td><strong>${o.id}</strong></td>
                <td>${o.customer}</td>
                <td>${o.phone}</td>
                <td>${o.service}</td>
                <td>${o.quantity}</td>
                <td><span class="status-badge ${o.status}">${o.status}</span></td>
                <td>${o.date}</td>
            </tr>
        `).join('');

        // Recent orders (last 3)
        if (recentBody) {
            const recent = orders.slice(-3).reverse();
            recentBody.innerHTML = recent.map(o => `
                <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.customer}</td>
                    <td>${o.service}</td>
                    <td><span class="status-badge ${o.status}">${o.status}</span></td>
                    <td>${o.date}</td>
                </tr>
            `).join('') || `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No orders yet</td></tr>`;
        }

        // Update dashboard stats
        document.getElementById('totalOrders').textContent = orders.length;
    };

    // Render Appointments
    const renderAppointments = () => {
        const appointments = DB.getAppointments();
        const tbody = document.getElementById('appointmentsBody');
        const count = document.getElementById('appointmentCount');

        if (count) count.textContent = appointments.length;

        if (!appointments.length) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--text-muted);">No appointments found</td></tr>`;
            return;
        }

        tbody.innerHTML = appointments.map(a => `
            <tr>
                <td><strong>${a.id}</strong></td>
                <td>${a.name}</td>
                <td>${a.phone}</td>
                <td>${a.service}</td>
                <td>${a.date}</td>
                <td>${a.time}</td>
                <td><span class="status-badge ${a.status}">${a.status}</span></td>
            </tr>
        `).join('');

        document.getElementById('totalAppointments').textContent = appointments.length;
    };

    // Render CVs
    const renderCVs = () => {
        const cvs = DB.getCVs();
        const tbody = document.getElementById('cvsBody');

        if (!cvs.length) {
            tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">No CVs found</td></tr>`;
            return;
        }

        tbody.innerHTML = cvs.map((cv, i) => `
            <tr>
                <td>CV-${String(i+1).padStart(3, '0')}</td>
                <td>${cv.name || 'Unnamed'}</td>
                <td>${cv.createdAt || 'N/A'}</td>
                <td>
                    <button class="btn btn-sm btn-primary">View</button>
                    <button class="btn btn-sm btn-secondary">Delete</button>
                </td>
            </tr>
        `).join('');

        document.getElementById('totalCVs').textContent = cvs.length;
    };

    // Render Results
    const renderResults = () => {
        const results = DB.getResults();
        const tbody = document.getElementById('resultsBody');

        if (!results.length) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No results found</td></tr>`;
            return;
        }

        tbody.innerHTML = results.map(r => `
            <tr>
                <td><strong>${r.reference}</strong></td>
                <td>${r.name}</td>
                <td>${r.program}</td>
                <td><span class="status-badge ${r.status.toLowerCase()}">${r.status}</span></td>
                <td>${r.date}</td>
            </tr>
        `).join('');

        document.getElementById('totalResults').textContent = results.length;
    };

    // ===== INIT =====
    const init = () => {
        renderOrders();
        renderAppointments();
        renderCVs();
        renderResults();

        // Set default theme
        const themeSelect = document.getElementById('defaultTheme');
        if (themeSelect) {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            themeSelect.value = currentTheme || 'light';
            themeSelect.addEventListener('change', (e) => {
                window.themeManager?.applyTheme(e.target.value);
            });
        }

        // Save settings
        document.getElementById('saveSettings')?.addEventListener('click', () => {
            alert('Settings saved successfully!');
        });

        // Add CV template
        document.getElementById('addCVTemplate')?.addEventListener('click', () => {
            alert('CV Template creator will open here.');
        });

        // Add result
        document.getElementById('addResult')?.addEventListener('click', () => {
            const name = prompt('Enter student name:');
            if (name) {
                const program = prompt('Enter program:');
                const results = DB.getResults();
                const newResult = {
                    reference: `RES-${String(results.length+1).padStart(3, '0')}`,
                    name: name,
                    program: program || 'N/A',
                    status: 'Pending',
                    date: new Date().toISOString().split('T')[0]
                };
                results.push(newResult);
                DB.setResults(results);
                renderResults();
            }
        });
    };

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // ===== THEME TOGGLE =====
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        window.themeManager?.toggleTheme();
        const themeSelect = document.getElementById('defaultTheme');
        if (themeSelect) {
            themeSelect.value = document.documentElement.getAttribute('data-theme');
        }
    });

    // ===== KEYBOARD SHORTCUTS =====
    document.addEventListener('keydown', (e) => {
        // Ctrl + 1-6 for navigation
        if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
            e.preventDefault();
            const sections = ['dashboard', 'orders', 'appointments', 'cvs', 'results', 'settings'];
            const index = parseInt(e.key) - 1;
            if (sections[index]) {
                navigateTo(sections[index]);
            }
        }
    });

})();