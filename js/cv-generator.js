/**
 * CV Generator - COMPLETE FIXED VERSION
 * All buttons work, real-time preview for ALL fields
 */

(() => {
    'use strict';

    // ===== STATE =====
    let cvData = {
        personalDetails: {
            fullName: '',
            address: '',
            phone: '',
            email: '',
            maritalStatus: '',
            dob: '',
            nationality: '',
            photo: null,
            photoLayout: 'beside'
        },
        profile: '',
        education: [],
        competencies: [],
        appointments: [],
        workExperience: [],
        memberships: [],
        certifications: [],
        references: [],
        customSections: []
    };

    let isGenerating = false;

    // ===== DOM REFS =====
    const form = document.getElementById('cvForm');
    const preview = document.getElementById('cvDocument');

    // ===== FIELD GENERATORS =====
    const getEducationFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Degree / Certificate</label>
                <input type="text" data-field="degree" value="${data.degree || ''}" placeholder="e.g. BSc Computer Science" class="cv-input education-input"/>
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" data-field="institution" value="${data.institution || ''}" placeholder="e.g. University of Ghana" class="cv-input education-input"/>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Year</label>
                    <input type="text" data-field="year" value="${data.year || ''}" placeholder="e.g. 2015-2019" class="cv-input education-input"/>
                </div>
                <div class="form-group">
                    <label>Additional Information</label>
                    <input type="text" data-field="additional" value="${data.additional || ''}" placeholder="e.g. Second Class Upper" class="cv-input education-input"/>
                </div>
            </div>
        `;
    };

    const getCompetencyFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Skill Category</label>
                <select data-field="type" class="cv-select competency-select">
                    <option value="Technical" ${data.type === 'Technical' ? 'selected' : ''}>Technical Skills</option>
                    <option value="Professional" ${data.type === 'Professional' ? 'selected' : ''}>Professional Skills</option>
                    <option value="Soft" ${data.type === 'Soft' ? 'selected' : ''}>Soft Skills</option>
                </select>
            </div>
            <div class="form-group">
                <label>Skills (comma separated)</label>
                <input type="text" data-field="skill" value="${data.skill || ''}" placeholder="e.g. MS Excel, SAP, Tally" class="cv-input competency-input"/>
            </div>
        `;
    };

    const getAppointmentFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Title</label>
                <input type="text" data-field="title" value="${data.title || ''}" placeholder="e.g. Research Assistant" class="cv-input appointment-input"/>
            </div>
            <div class="form-group">
                <label>Organization</label>
                <input type="text" data-field="organization" value="${data.organization || ''}" placeholder="e.g. University of Ghana" class="cv-input appointment-input"/>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Year</label>
                    <input type="text" data-field="startYear" value="${data.startYear || ''}" placeholder="e.g. 2024" class="cv-input appointment-input"/>
                </div>
                <div class="form-group">
                    <label>End Year</label>
                    <input type="text" data-field="endYear" value="${data.endYear || ''}" placeholder="e.g. Present" class="cv-input appointment-input"/>
                </div>
            </div>
            <div class="form-group">
                <label>Responsibilities</label>
                <textarea data-field="responsibilities" rows="2" placeholder="List key responsibilities" class="cv-textarea appointment-textarea">${data.responsibilities || ''}</textarea>
            </div>
            <div class="form-group">
                <label>Achievements</label>
                <textarea data-field="achievements" rows="2" placeholder="List key achievements" class="cv-textarea appointment-textarea">${data.achievements || ''}</textarea>
            </div>
        `;
    };

    const getWorkExperienceFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" data-field="jobTitle" value="${data.jobTitle || ''}" placeholder="e.g. Senior Developer" class="cv-input work-input"/>
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" data-field="company" value="${data.company || ''}" placeholder="e.g. Tech Ghana Ltd" class="cv-input work-input"/>
            </div>
            <div class="form-group">
                <label>Location</label>
                <input type="text" data-field="location" value="${data.location || ''}" placeholder="e.g. Accra, Ghana" class="cv-input work-input"/>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="text" data-field="startDate" value="${data.startDate || ''}" placeholder="e.g. Jan 2020" class="cv-input work-input"/>
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="text" data-field="endDate" value="${data.endDate || ''}" placeholder="e.g. Present" class="cv-input work-input"/>
                </div>
            </div>
            <div class="form-group">
                <label>Responsibilities</label>
                <textarea data-field="responsibilities" rows="2" placeholder="List key responsibilities" class="cv-textarea work-textarea">${data.responsibilities || ''}</textarea>
            </div>
            <div class="form-group">
                <label>Achievements</label>
                <textarea data-field="achievements" rows="2" placeholder="List key achievements" class="cv-textarea work-textarea">${data.achievements || ''}</textarea>
            </div>
        `;
    };

    const getMembershipFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Membership Name</label>
                <input type="text" data-field="name" value="${data.name || ''}" placeholder="e.g. Institute of Chartered Accountants" class="cv-input membership-input"/>
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" data-field="organization" value="${data.organization || ''}" placeholder="e.g. ICA Ghana" class="cv-input membership-input"/>
            </div>
            <div class="form-group">
                <label>Year</label>
                <input type="text" data-field="year" value="${data.year || ''}" placeholder="e.g. 2025" class="cv-input membership-input"/>
            </div>
        `;
    };

    const getCertificationFields = (data = {}, index = 0) => {
    return `
        <div class="form-group">
            <label>Certification Name</label>
            <input type="text" data-field="name" value="${data.name || ''}" placeholder="e.g. Project Management Professional" class="cv-input certification-input"/>
        </div>
        <div class="form-group">
            <label>Issuing Body</label>
            <input type="text" data-field="organization" value="${data.organization || ''}" placeholder="e.g. PMI" class="cv-input certification-input"/>
        </div>
        <div class="form-group">
            <label>Year</label>
            <input type="text" data-field="year" value="${data.year || ''}" placeholder="e.g. 2025" class="cv-input certification-input"/>
        </div>
    `;
    };

    const getReferenceFields = (data = {}, index = 0) => {
        return `
            <div class="form-group">
                <label>Referee Name</label>
                <input type="text" data-field="name" value="${data.name || ''}" placeholder="e.g. Dr. Kwame Nkrumah" class="cv-input reference-input"/>
            </div>
            <div class="form-group">
                <label>Position</label>
                <input type="text" data-field="position" value="${data.position || ''}" placeholder="e.g. Senior Lecturer" class="cv-input reference-input"/>
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" data-field="institution" value="${data.institution || ''}" placeholder="e.g. University of Ghana" class="cv-input reference-input"/>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" data-field="phone" value="${data.phone || ''}" placeholder="e.g. 0244000000" class="cv-input reference-input"/>
                </div>
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" data-field="email" value="${data.email || ''}" placeholder="e.g. john@example.com" class="cv-input reference-input"/>
                </div>
            </div>
        `;
    };

    // ===== ADD ENTRY FUNCTION =====
    const addEntry = (type, fieldGenerator) => {
        console.log('Adding entry of type:', type);
        
        const containerId = type + 'Entries';
        const container = document.getElementById(containerId);
        
        if (!container) {
            console.error('❌ Container not found:', containerId);
            return;
        }
        
        console.log('✅ Container found:', containerId);

        const index = container.querySelectorAll('.entry-item').length;

        const wrapper = document.createElement('div');
        wrapper.className = 'entry-item';
        wrapper.dataset.index = index;
        
        const labels = {
            education: 'Education',
            competency: 'Skill Group',
            appointment: 'Appointment',
            workExperience: 'Work Experience',
            membership: 'Membership',
            certification: 'Certification',
            reference: 'Reference'
        };
        const label = labels[type] || type.charAt(0).toUpperCase() + type.slice(1);

        wrapper.innerHTML = `
            <div class="entry-header">
                <span>${label} ${index + 1}</span>
                <button type="button" class="entry-remove" onclick="removeEntry(this, '${type}')">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            ${fieldGenerator({}, index)}
        `;

        container.appendChild(wrapper);

        // Add real-time listeners
        wrapper.querySelectorAll('input, textarea, select').forEach(el => {
            el.addEventListener('input', function() {
                collectFormData();
                saveCVDraft();
                renderPreview();
            });
        });

        saveCVDraft();
        renderPreview();
        
        console.log(`✅ ${label} ${index + 1} added successfully`);
        wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    // ===== REMOVE ENTRY =====
    window.removeEntry = function(btn, type) {
        const item = btn.closest('.entry-item');
        if (item) {
            item.remove();
            const container = document.getElementById(type + 'Entries');
            if (container) {
                const labels = {
                    education: 'Education',
                    competency: 'Skill Group',
                    appointment: 'Appointment',
                    workExperience: 'Work Experience',
                    membership: 'Membership',
                    certification: 'Certification',
                    reference: 'Reference'
                };
                const label = labels[type] || type.charAt(0).toUpperCase() + type.slice(1);
                container.querySelectorAll('.entry-item').forEach((el, i) => {
                    const labelEl = el.querySelector('.entry-header span');
                    if (labelEl) {
                        labelEl.textContent = `${label} ${i + 1}`;
                    }
                });
            }
            saveCVDraft();
            renderPreview();
        }
    };

    // ===== COLLECT FORM DATA =====
    const collectFormData = () => {
        // Personal Details - get values directly from DOM
        const fullNameEl = document.getElementById('cvFullName');
        const addressEl = document.getElementById('cvAddress');
        const phoneEl = document.getElementById('cvPhone');
        const emailEl = document.getElementById('cvEmail');
        const maritalEl = document.getElementById('cvMaritalStatus');
        const dobEl = document.getElementById('cvDob');
        const nationalityEl = document.getElementById('cvNationality');
        const profileEl = document.getElementById('cvProfile');

        cvData.personalDetails.fullName = fullNameEl ? fullNameEl.value : '';
        cvData.personalDetails.address = addressEl ? addressEl.value : '';
        cvData.personalDetails.phone = phoneEl ? phoneEl.value : '';
        cvData.personalDetails.email = emailEl ? emailEl.value : '';
        cvData.personalDetails.maritalStatus = maritalEl ? maritalEl.value : '';
        cvData.personalDetails.dob = dobEl ? dobEl.value : '';
        cvData.personalDetails.nationality = nationalityEl ? nationalityEl.value : '';
        cvData.profile = profileEl ? profileEl.value : '';

        // Dynamic entries
        cvData.education = collectEntries('education');
        cvData.competencies = collectEntries('competency');
        cvData.appointments = collectEntries('appointment');
        cvData.workExperience = collectEntries('workExperience');
        cvData.memberships = collectEntries('membership');
        cvData.certifications = collectEntries('certification');
        cvData.references = collectEntries('reference');
        cvData.customSections = collectCustomSections();
    };

    const collectEntries = (type) => {
        const entries = [];
        const container = document.getElementById(type + 'Entries');
        if (!container) return entries;

        container.querySelectorAll('.entry-item').forEach((item) => {
            const data = {};
            item.querySelectorAll('input, textarea, select').forEach(input => {
                const key = input.dataset.field;
                if (key) {
                    data[key] = input.value;
                }
            });
            if (Object.values(data).some(v => v && v.trim())) {
                entries.push(data);
            }
        });
        return entries;
    };

    const collectCustomSections = () => {
        const sections = [];
        const container = document.getElementById('customSectionsEntries');
        if (!container) return sections;

        container.querySelectorAll('.custom-section-item').forEach((item) => {
            const title = item.querySelector('.custom-section-title')?.value || '';
            const content = item.querySelector('.custom-section-content')?.value || '';
            if (title || content) {
                sections.push({ title, content });
            }
        });
        return sections;
    };

    // ===== SAVE DRAFT =====
    const saveCVDraft = () => {
        try {
            localStorage.setItem('pinp-cv-draft', JSON.stringify(cvData));
        } catch (e) {
            console.warn('Could not save draft:', e);
        }
    };

    window.saveCVDraft = saveCVDraft;

    // ===== LOAD DRAFT =====
    const loadDraft = () => {
        const saved = localStorage.getItem('pinp-cv-draft');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                cvData = { ...cvData, ...data };
                populateForm();
            } catch (e) {
                console.warn('Could not load draft');
            }
        }
    };

    // ===== POPULATE FORM =====
    const populateForm = () => {
        // Personal Details
        document.getElementById('cvFullName').value = cvData.personalDetails.fullName || '';
        document.getElementById('cvAddress').value = cvData.personalDetails.address || '';
        document.getElementById('cvPhone').value = cvData.personalDetails.phone || '';
        document.getElementById('cvEmail').value = cvData.personalDetails.email || '';
        document.getElementById('cvMaritalStatus').value = cvData.personalDetails.maritalStatus || '';
        document.getElementById('cvDob').value = cvData.personalDetails.dob || '';
        document.getElementById('cvNationality').value = cvData.personalDetails.nationality || '';
        document.getElementById('cvProfile').value = cvData.profile || '';

        // Populate dynamic entries
        populateEntries('education', cvData.education, getEducationFields);
        populateEntries('competency', cvData.competencies, getCompetencyFields);
        populateEntries('appointment', cvData.appointments, getAppointmentFields);
        populateEntries('workExperience', cvData.workExperience, getWorkExperienceFields);
        populateEntries('membership', cvData.memberships, getMembershipFields);
        populateEntries('certification', cvData.certifications, getCertificationFields);
        populateEntries('reference', cvData.references, getReferenceFields);

        // Populate custom sections
        cvData.customSections.forEach(section => {
            addCustomSection(section.title, section.content);
        });
    };

    const populateEntries = (type, data, fieldGenerator) => {
        const container = document.getElementById(type + 'Entries');
        if (!container) return;

        container.innerHTML = '';
        data.forEach((item, index) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'entry-item';
            wrapper.dataset.index = index;
            
            const labels = {
                education: 'Education',
                competency: 'Skill Group',
                appointment: 'Appointment',
                workExperience: 'Work Experience',
                membership: 'Membership',
                certification: 'Certification',
                reference: 'Reference'
            };
            const label = labels[type] || type.charAt(0).toUpperCase() + type.slice(1);

            wrapper.innerHTML = `
                <div class="entry-header">
                    <span>${label} ${index + 1}</span>
                    <button type="button" class="entry-remove" onclick="removeEntry(this, '${type}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                ${fieldGenerator(item, index)}
            `;
            container.appendChild(wrapper);
            
            // Add real-time listeners with 'input' event
            wrapper.querySelectorAll('input, textarea, select').forEach(el => {
                el.addEventListener('input', function() {
                    collectFormData();
                    saveCVDraft();
                    renderPreview();
                });
            });
        });
    };

    // ===== CUSTOM SECTIONS =====
    const addCustomSection = (title = '', content = '') => {
        const container = document.getElementById('customSectionsEntries');
        if (!container) return;

        const index = container.querySelectorAll('.custom-section-item').length;

        const wrapper = document.createElement('div');
        wrapper.className = 'entry-item custom-section-item';
        wrapper.dataset.index = index;
        wrapper.innerHTML = `
            <div class="entry-header">
                <span>Custom Section ${index + 1}</span>
                <button type="button" class="entry-remove" onclick="removeCustomSection(this)">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="form-group">
                <label>Section Title</label>
                <input type="text" class="custom-section-title" value="${title}" placeholder="e.g. Publications, Awards, Languages"/>
            </div>
            <div class="form-group">
                <label>Content</label>
                <textarea class="custom-section-content" rows="3" placeholder="Enter section content...">${content}</textarea>
            </div>
        `;
        container.appendChild(wrapper);

        wrapper.querySelectorAll('input, textarea').forEach(el => {
            el.addEventListener('input', function() {
                collectFormData();
                saveCVDraft();
                renderPreview();
            });
        });

        saveCVDraft();
        renderPreview();
    };

    window.addCustomSection = addCustomSection;

    window.removeCustomSection = function(btn) {
        const item = btn.closest('.entry-item');
        if (item) {
            item.remove();
            const container = document.getElementById('customSectionsEntries');
            if (container) {
                container.querySelectorAll('.custom-section-item').forEach((el, i) => {
                    const label = el.querySelector('.entry-header span');
                    if (label) {
                        label.textContent = `Custom Section ${i + 1}`;
                    }
                });
            }
            saveCVDraft();
            renderPreview();
        }
    };

    // ===== SETUP PERSONAL DETAILS REAL-TIME LISTENERS =====
    const setupPersonalDetailsListeners = () => {
        // Personal Details fields - using 'input' event for instant updates
        const personalFields = [
            'cvFullName',
            'cvAddress', 
            'cvPhone',
            'cvEmail',
            'cvMaritalStatus',
            'cvDob',
            'cvNationality'
        ];

        personalFields.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                // Remove any existing listeners by cloning
                const newEl = el.cloneNode(true);
                el.parentNode.replaceChild(newEl, el);
                
                // Add 'input' event for real-time updates
                newEl.addEventListener('input', function() {
                    collectFormData();
                    saveCVDraft();
                    renderPreview();
                });
                
                // Also handle 'change' for select elements and date inputs
                newEl.addEventListener('change', function() {
                    collectFormData();
                    saveCVDraft();
                    renderPreview();
                });
            }
        });

        // Personal Profile textarea - using 'input' event
        const profileEl = document.getElementById('cvProfile');
        if (profileEl) {
            const newProfile = profileEl.cloneNode(true);
            profileEl.parentNode.replaceChild(newProfile, profileEl);
            
            newProfile.addEventListener('input', function() {
                collectFormData();
                saveCVDraft();
                renderPreview();
            });
        }
    };

    // ===== SETUP BUTTON LISTENERS =====
    const setupButtonListeners = () => {
        console.log('Setting up button listeners...');

        // Education
        const addEducationBtn = document.getElementById('addEducationBtn');
        if (addEducationBtn) {
            console.log('✅ Education button found');
            const newBtn = addEducationBtn.cloneNode(true);
            addEducationBtn.parentNode.replaceChild(newBtn, addEducationBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Education button clicked');
                addEntry('education', getEducationFields);
            });
        } else {
            console.error('❌ Education button NOT found');
        }

        // Competency
        const addCompetencyBtn = document.getElementById('addCompetencyBtn');
        if (addCompetencyBtn) {
            console.log('✅ Competency button found');
            const newBtn = addCompetencyBtn.cloneNode(true);
            addCompetencyBtn.parentNode.replaceChild(newBtn, addCompetencyBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Competency button clicked');
                addEntry('competency', getCompetencyFields);
            });
        } else {
            console.error('❌ Competency button NOT found');
        }

        // Appointment
        const addAppointmentBtn = document.getElementById('addAppointmentBtn');
        if (addAppointmentBtn) {
            console.log('✅ Appointment button found');
            const newBtn = addAppointmentBtn.cloneNode(true);
            addAppointmentBtn.parentNode.replaceChild(newBtn, addAppointmentBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Appointment button clicked');
                addEntry('appointment', getAppointmentFields);
            });
        } else {
            console.error('❌ Appointment button NOT found');
        }

        // Work Experience
        const addWorkExperienceBtn = document.getElementById('addWorkExperienceBtn');
        if (addWorkExperienceBtn) {
            console.log('✅ Work Experience button found');
            const newBtn = addWorkExperienceBtn.cloneNode(true);
            addWorkExperienceBtn.parentNode.replaceChild(newBtn, addWorkExperienceBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Work Experience button clicked');
                addEntry('workExperience', getWorkExperienceFields);
            });
        } else {
            console.error('❌ Work Experience button NOT found');
        }

        // Membership
        const addMembershipBtn = document.getElementById('addMembershipBtn');
        if (addMembershipBtn) {
            console.log('✅ Membership button found');
            const newBtn = addMembershipBtn.cloneNode(true);
            addMembershipBtn.parentNode.replaceChild(newBtn, addMembershipBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Membership button clicked');
                addEntry('membership', getMembershipFields);
            });
        } else {
            console.error('❌ Membership button NOT found');
        }

        // Certification - FIXED with direct approach
        const addCertificationBtn = document.getElementById('addCertificationBtn');
        console.log('Looking for Certification button:', addCertificationBtn);
        
        if (addCertificationBtn) {
            console.log('✅ Certification button found in DOM');
            
            // Remove any existing listeners by cloning
            const newBtn = addCertificationBtn.cloneNode(true);
            addCertificationBtn.parentNode.replaceChild(newBtn, addCertificationBtn);
            
            // Direct click handler
            newBtn.onclick = function(e) {
                e.preventDefault();
                console.log('🔵 Certification button clicked - Adding certification');
                addEntry('certification', getCertificationFields);
                return false;
            };
            
            // Also add event listener as backup
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('🟢 Certification button clicked via listener');
                addEntry('certification', getCertificationFields);
            });
            
            console.log('✅ Certification button listener attached successfully');
        } else {
            console.error('❌ Certification button NOT found in DOM');
            // Try alternative selectors
            const altBtn = document.querySelector('[id*="certification" i]');
            if (altBtn) {
                console.log('Found alternative certification button:', altBtn);
                altBtn.onclick = function(e) {
                    e.preventDefault();
                    console.log('Alternative certification button clicked');
                    addEntry('certification', getCertificationFields);
                    return false;
                };
            }
        }

        // Reference
        const addReferenceBtn = document.getElementById('addReferenceBtn');
        if (addReferenceBtn) {
            console.log('✅ Reference button found');
            const newBtn = addReferenceBtn.cloneNode(true);
            addReferenceBtn.parentNode.replaceChild(newBtn, addReferenceBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Reference button clicked');
                addEntry('reference', getReferenceFields);
            });
        } else {
            console.error('❌ Reference button NOT found');
        }

        // Custom Section
        const addCustomSectionBtn = document.getElementById('addCustomSectionBtn');
        if (addCustomSectionBtn) {
            console.log('✅ Custom Section button found');
            const newBtn = addCustomSectionBtn.cloneNode(true);
            addCustomSectionBtn.parentNode.replaceChild(newBtn, addCustomSectionBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Custom Section button clicked');
                addCustomSection();
            });
        } else {
            console.error('❌ Custom Section button NOT found');
        }

        // Save Draft
        const saveDraftBtn = document.getElementById('saveDraftBtn');
        if (saveDraftBtn) {
            const newBtn = saveDraftBtn.cloneNode(true);
            saveDraftBtn.parentNode.replaceChild(newBtn, saveDraftBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                collectFormData();
                saveCVDraft();
                showNotification('Draft saved successfully!', 'success');
            });
        }

        // Generate Free PDF
        const generateFreePDFBtn = document.getElementById('generateFreePDFBtn');
        if (generateFreePDFBtn) {
            const newBtn = generateFreePDFBtn.cloneNode(true);
            generateFreePDFBtn.parentNode.replaceChild(newBtn, generateFreePDFBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                generateCVPDF('free');
            });
        }

        // Generate Premium PDF
        const generatePremiumPDFBtn = document.getElementById('generatePremiumPDFBtn');
        if (generatePremiumPDFBtn) {
            const newBtn = generatePremiumPDFBtn.cloneNode(true);
            generatePremiumPDFBtn.parentNode.replaceChild(newBtn, generatePremiumPDFBtn);
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                generateCVPDF('premium');
            });
        }
        
        console.log('✅ All button listeners setup complete');
    };

    // ===== PHOTO UPLOAD =====
    const setupPhotoUpload = () => {
        const input = document.getElementById('cvPhoto');
        const preview = document.getElementById('photoPreview');

        if (!input || !preview) return;

        const newInput = input.cloneNode(true);
        input.parentNode.replaceChild(newInput, input);

        newInput.addEventListener('change', function(e) {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(ev) {
                    preview.innerHTML = `<img src="${ev.target.result}" alt="Profile Photo"/>`;
                    preview.classList.add('has-image');
                    cvData.personalDetails.photo = ev.target.result;
                    saveCVDraft();
                    renderPreview();
                };
                reader.readAsDataURL(file);
            }
        });

        const newPreview = preview.cloneNode(true);
        preview.parentNode.replaceChild(newPreview, preview);
        newPreview.addEventListener('click', () => {
            newInput.click();
        });
    };

    // ===== PHOTO LAYOUT BUTTONS - FIXED =====
    const setupLayoutButtons = () => {
    const buttons = document.querySelectorAll('.layout-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active from all buttons
            buttons.forEach(b => b.classList.remove('active'));
            // Add active to clicked button
            this.classList.add('active');
            
            // Update state and preview
            cvData.personalDetails.photoLayout = this.dataset.layout;
            saveCVDraft();
            renderPreview();
        });
    });

    // Set initial active state
    const activeLayout = cvData.personalDetails.photoLayout || 'beside';
    document.querySelector(`.layout-btn[data-layout="${activeLayout}"]`)?.classList.add('active');
    };

    // ===== SECTION TOGGLES =====
    const setupSectionToggles = () => {
        document.querySelectorAll('.section-toggle').forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
            newBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const target = document.getElementById(this.dataset.target);
                if (target) {
                    target.classList.toggle('collapsed');
                    this.classList.toggle('active');
                }
            });
        });

        document.querySelectorAll('.cv-section-header-form').forEach(header => {
            header.addEventListener('click', function() {
                const toggle = this.querySelector('.section-toggle');
                if (toggle) {
                    toggle.click();
                }
            });
        });
    };

    // ===== RENDER PREVIEW - FIXED FORMATTING =====
    const renderPreview = () => {
    collectFormData();
    const doc = document.getElementById('cvDocument');
    if (!doc) return;

    const pd = cvData.personalDetails;
    const hasPhoto = pd.photo && pd.photo.length > 0;
    const layout = pd.photoLayout || 'beside';

    let html = '';

    // Watermark for free version
    html += `
        <div class="cv-watermark-overlay">
            <img src="assets/images/pinp-logo.png" alt="PIN-P ENTERPRISE" class="watermark-logo"/>
            <div class="watermark-text">PIN-P ENTERPRISE</div>
        </div>
    `;

    html += `<div class="cv-title">Curriculum Vitae</div>`;

    // Header with photo - NAME CENTERED, everything else left-aligned
    html += `<div class="cv-header photo-${layout}">`;
    if (hasPhoto) {
        html += `<div class="cv-header-photo"><img src="${pd.photo}" alt="Profile Photo"/></div>`;
    }
    html += `
        <div class="cv-header-info">
            <div class="cv-name" style="text-align:center; text-transform:uppercase;">${pd.fullName || 'FULL NAME'}</div>
            <div style="text-align:left; padding-left: 0;">
                ${pd.address ? `<div class="cv-detail" style="text-align:left;">Residential Address: ${pd.address}</div>` : ''}
                ${pd.phone ? `<div class="cv-detail" style="text-align:left;">Phone Number: ${pd.phone}</div>` : ''}
                ${pd.email ? `<div class="cv-detail" style="text-align:left;">Email: ${pd.email}</div>` : ''}
                ${pd.maritalStatus ? `<div class="cv-detail" style="text-align:left;">Marital Status: ${pd.maritalStatus}</div>` : ''}
                ${pd.dob ? `<div class="cv-detail" style="text-align:left;">Date of Birth: ${pd.dob}</div>` : ''}
                ${pd.nationality ? `<div class="cv-detail" style="text-align:left;">Nationality: ${pd.nationality}</div>` : ''}
            </div>
        </div>
    `;
    html += `</div>`;

    // Personal Profile - Justified
    if (cvData.profile && cvData.profile.trim()) {
        html += `
            <div class="cv-section">
                <div class="cv-section-header">Personal Profile</div>
                <div class="cv-section-content">
                    <p style="text-align:justify;">${cvData.profile}</p>
                </div>
            </div>
        `;
    }

        // Education
        if (cvData.education && cvData.education.length > 0) {
            const validEducation = cvData.education.filter(e => e.degree || e.institution);
            if (validEducation.length > 0) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">Education</div>
                        <div class="cv-section-content">
                            ${validEducation.map(edu => `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${edu.degree || ''}</div>
                                    <div class="cv-entry-sub">${edu.institution || ''}</div>
                                    <div class="cv-entry-meta">${edu.year || ''} ${edu.additional ? '| ' + edu.additional : ''}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        // Core Competencies
        if (cvData.competencies && cvData.competencies.length > 0) {
            const validCompetencies = cvData.competencies.filter(c => c.skill && c.skill.trim());
            if (validCompetencies.length > 0) {
                const techSkills = validCompetencies.filter(c => c.type === 'Technical');
                const profSkills = validCompetencies.filter(c => c.type === 'Professional');
                const softSkills = validCompetencies.filter(c => c.type === 'Soft');

                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">Core Competencies</div>
                        <div class="cv-section-content">
                            ${techSkills.length > 0 ? `
                                <div><strong>Technical Skills:</strong> ${techSkills.map(c => c.skill).join(', ')}</div>
                            ` : ''}
                            ${profSkills.length > 0 ? `
                                <div><strong>Professional Skills:</strong> ${profSkills.map(c => c.skill).join(', ')}</div>
                            ` : ''}
                            ${softSkills.length > 0 ? `
                                <div><strong>Soft Skills:</strong> ${softSkills.map(c => c.skill).join(', ')}</div>
                            ` : ''}
                        </div>
                    </div>
                `;
            }
        }

        // Academic & Professional Appointments
        if (cvData.appointments && cvData.appointments.length > 0) {
            const validAppointments = cvData.appointments.filter(a => a.title || a.organization);
            if (validAppointments.length > 0) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">Academic & Professional Appointments</div>
                        <div class="cv-section-content">
                            ${validAppointments.map(app => `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${app.title || ''}</div>
                                    <div class="cv-entry-sub">${app.organization || ''}</div>
                                    <div class="cv-entry-meta">${app.startYear || ''} - ${app.endYear || ''}</div>
                                    ${app.responsibilities ? `<div class="cv-entry-desc">• ${app.responsibilities.replace(/\n/g, '<br/>• ')}</div>` : ''}
                                    ${app.achievements ? `<div class="cv-entry-desc">Achievements: ${app.achievements}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        // Work Experience
        if (cvData.workExperience && cvData.workExperience.length > 0) {
            const validWork = cvData.workExperience.filter(w => w.jobTitle || w.company);
            if (validWork.length > 0) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">Work Experience</div>
                        <div class="cv-section-content">
                            ${validWork.map(work => `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${work.jobTitle || ''}</div>
                                    <div class="cv-entry-sub">${work.company || ''}${work.location ? ' | ' + work.location : ''}</div>
                                    <div class="cv-entry-meta">${work.startDate || ''} - ${work.endDate || ''}</div>
                                    ${work.responsibilities ? `<div class="cv-entry-desc">• ${work.responsibilities.replace(/\n/g, '<br/>• ')}</div>` : ''}
                                    ${work.achievements ? `<div class="cv-entry-desc">Achievements: ${work.achievements}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        // Professional Memberships & Certifications
        const hasMemberships = cvData.memberships && cvData.memberships.some(m => m.name || m.organization);
        const hasCertifications = cvData.certifications && cvData.certifications.some(c => c.name || c.organization);

        if (hasMemberships || hasCertifications) {
            html += `
                <div class="cv-section">
                    <div class="cv-section-header">Professional Membership and Certifications</div>
                    <div class="cv-section-content">
                        ${cvData.memberships && cvData.memberships.map(m => `
                            ${(m.name || m.organization) ? `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${m.name || ''}</div>
                                    <div class="cv-entry-sub">${m.organization || ''}${m.year ? ' (' + m.year + ')' : ''}</div>
                                </div>
                            ` : ''}
                        `).join('')}
                        ${cvData.certifications && cvData.certifications.map(c => `
                            ${(c.name || c.organization) ? `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${c.name || ''}</div>
                                    <div class="cv-entry-sub">${c.organization || ''}${c.year ? ' – ' + c.year : ''}</div>
                                </div>
                            ` : ''}
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Custom Sections
        cvData.customSections.forEach(section => {
            if (section.title && section.title.trim() && section.content && section.content.trim()) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">${section.title.toUpperCase()}</div>
                        <div class="cv-section-content">
                            <p>${section.content}</p>
                        </div>
                    </div>
                `;
            }
        });

        // References
        if (cvData.references && cvData.references.length > 0) {
            const validRefs = cvData.references.filter(r => r.name);
            if (validRefs.length > 0) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-header">References</div>
                        <div class="cv-section-content">
                            ${validRefs.map(ref => `
                                <div class="cv-entry">
                                    <div class="cv-entry-title">${ref.name || ''}</div>
                                    <div>${ref.position || ''}${ref.institution ? ' | ' + ref.institution : ''}</div>
                                    ${ref.phone ? `<div>${ref.phone}</div>` : ''}
                                    ${ref.email ? `<div>${ref.email}</div>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        doc.innerHTML = html;
    };

    window.renderCVPreview = renderPreview;

    // ===== GENERATE PDF =====
    const generateCVPDF = (type) => {
        if (isGenerating) return;
        isGenerating = true;

        showNotification('Generating PDF...', 'info');

        collectFormData();

        const hasContent = cvData.personalDetails.fullName || 
                          cvData.profile || 
                          cvData.education.length > 0;

        if (!hasContent) {
            showNotification('Please add some content to your CV first.', 'error');
            isGenerating = false;
            return;
        }

        if (type === 'premium') {
            if (!confirm('Premium PDF: This is a paid feature. Proceed with payment?')) {
                isGenerating = false;
                return;
            }
            generatePremiumPDF();
        } else {
            generateFreePDF();
        }

        isGenerating = false;
    };

    window.generateCVPDF = generateCVPDF;

    // ===== GENERATE FREE PDF - FIXED STYLES =====
    const generateFreePDF = () => {
    const doc = document.getElementById('cvDocument');
    const clone = doc.cloneNode(true);
    
    const win = window.open('', '_blank');
    win.document.write(`
        <html>
            <head>
                <title>CV - PIN-P ENTERPRISE</title>
                <style>
                    body { 
                        margin: 0; 
                        padding: 0; 
                        background: #ffffff;
                    }
                    .cv-document { 
                        max-width: 794px; 
                        margin: 0 auto; 
                        padding: 50px 40px;
                        font-family: 'Times New Roman', Times, serif;
                        font-size: 12pt;
                        color: #000000;
                        position: relative;
                        min-height: 1123px;
                        line-height: 1.5;
                    }
                    /* All text black */
                    .cv-document * {
                        color: #000000 !important;
                    }
                    .cv-watermark-overlay {
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%) rotate(-30deg);
                        opacity: 0.06;
                        pointer-events: none;
                        text-align: center;
                        z-index: 10;
                    }
                    .cv-watermark-overlay .watermark-logo {
                        width: 120px;
                        height: 120px;
                        object-fit: contain;
                    }
                    .cv-watermark-overlay .watermark-text {
                        font-size: 24px;
                        font-weight: 800;
                        color: #003B87 !important;
                        letter-spacing: 3px;
                        font-family: 'Times New Roman', Times, serif;
                    }
                    .cv-title {
                        text-align: center;
                        font-size: 18pt;
                        font-weight: 700;
                        letter-spacing: 2px;
                        text-transform: uppercase;
                        color: #000000 !important;
                        margin-bottom: 24px;
                        padding-bottom: 8px;
                        border-bottom: 2px solid #000000;
                    }
                    .cv-header {
                        display: flex;
                        gap: 24px;
                        margin-bottom: 24px;
                        padding-bottom: 16px;
                        border-bottom: 1px solid #000000;
                    }
                    .cv-header.photo-beside { align-items: center; }
                    .cv-header.photo-above { 
                        flex-direction: column; 
                        align-items: center; 
                        text-align: center; 
                    }
                    .cv-header-photo { flex-shrink: 0; }
                    .cv-header-photo img {
                        width: 120px;
                        height: 120px;
                        border-radius: 50%;
                        object-fit: cover;
                        border: 3px solid #003B87;
                    }
                    .cv-header-info { flex: 1; }
                    .cv-header-info .cv-name {
                        font-size: 24pt;
                        font-weight: 700;
                        color: #000000 !important;
                        text-align: center;
                        text-transform: uppercase;
                        margin-bottom: 8px;
                    }
                    .cv-header-info .cv-detail {
                        font-size: 11pt;
                        color: #000000 !important;
                        margin: 2px 0;
                        line-height: 1.5;
                        text-align: left !important;
                    }
                    .cv-section { margin-bottom: 20px; }
                    .cv-section-header {
                        background: #e8f0fe;
                        padding: 6px 12px;
                        margin-bottom: 10px;
                        font-weight: 700;
                        font-size: 12pt;
                        text-transform: uppercase;
                        color: #000000 !important;
                        letter-spacing: 1px;
                    }
                    .cv-section-content { padding: 0 4px; }
                    .cv-section-content p {
                        font-size: 11pt;
                        line-height: 1.6;
                        color: #000000 !important;
                        margin: 4px 0;
                        text-align: justify;
                    }
                    .cv-entry { margin-bottom: 12px; }
                    .cv-entry-title {
                        font-weight: 700;
                        font-size: 12pt;
                        color: #000000 !important;
                    }
                    .cv-entry-sub {
                        font-weight: 600;
                        font-size: 11pt;
                        color: #000000 !important;
                    }
                    .cv-entry-meta {
                        font-size: 10pt;
                        color: #000000 !important;
                        font-style: italic;
                        margin: 2px 0;
                    }
                    .cv-entry-desc {
                        font-size: 10pt;
                        color: #000000 !important;
                        line-height: 1.5;
                        margin: 4px 0 0 16px;
                    }
                    @media print {
                        .cv-watermark-overlay { opacity: 0.06 !important; }
                        .cv-document { 
                            padding: 40px 50px !important;
                            box-shadow: none !important;
                        }
                    }
                </style>
            </head>
            <body>
                ${clone.outerHTML}
                <script>
                    window.onload = function() {
                        window.print();
                        setTimeout(function() { window.close(); }, 1000);
                    };
                <\/script>
            </body>
        </html>
    `);
    win.document.close();

    showNotification('Free PDF generated successfully!', 'success');
    };

    const generatePremiumPDF = () => {
        const doc = document.getElementById('cvDocument');
        const clone = doc.cloneNode(true);
        
        const watermark = clone.querySelector('.cv-watermark-overlay');
        if (watermark) {
            watermark.remove();
        }

        const win = window.open('', '_blank');
        win.document.write(`
            <html>
                <head>
                    <title>Premium CV - PIN-P ENTERPRISE</title>
                    <style>
                        body { margin: 0; padding: 0; }
                        .cv-document { 
                            max-width: 794px; 
                            margin: 0 auto; 
                            padding: 50px 40px;
                            font-family: 'Times New Roman', Times, serif;
                            color: #000;
                            min-height: 1123px;
                        }
                        .cv-title {
                            text-align: center;
                            font-size: 22px;
                            font-weight: 700;
                            letter-spacing: 2px;
                            text-transform: uppercase;
                            color: #000;
                            margin-bottom: 24px;
                            padding-bottom: 8px;
                            border-bottom: 2px solid #003B87;
                        }
                        .cv-header {
                            display: flex;
                            gap: 24px;
                            margin-bottom: 24px;
                            padding-bottom: 16px;
                            border-bottom: 1px solid #e0e0e0;
                        }
                        .cv-header.photo-beside { align-items: center; }
                        .cv-header.photo-above { 
                            flex-direction: column; 
                            align-items: center; 
                            text-align: center; 
                        }
                        .cv-header-photo { flex-shrink: 0; }
                        .cv-header-photo img {
                            width: 120px;
                            height: 120px;
                            border-radius: 50%;
                            object-fit: cover;
                            border: 3px solid #003B87;
                        }
                        .cv-header-info { flex: 1; }
                        .cv-header-info .cv-name {
                            font-size: 28px;
                            font-weight: 700;
                            color: #000;
                            margin-bottom: 4px;
                        }
                        .cv-header-info .cv-detail {
                            font-size: 14px;
                            color: #333;
                            margin: 2px 0;
                            line-height: 1.5;
                        }
                        .cv-section { margin-bottom: 20px; }
                        .cv-section-header {
                            background: #e8f0fe;
                            padding: 6px 12px;
                            margin-bottom: 10px;
                            font-weight: 700;
                            font-size: 14px;
                            text-transform: uppercase;
                            color: #000;
                            letter-spacing: 1px;
                        }
                        .cv-section-content { padding: 0 4px; }
                        .cv-section-content p {
                            font-size: 13px;
                            line-height: 1.6;
                            color: #000;
                            margin: 4px 0;
                        }
                        .cv-entry { margin-bottom: 12px; }
                        .cv-entry-title {
                            font-weight: 700;
                            font-size: 14px;
                            color: #000;
                        }
                        .cv-entry-sub {
                            font-weight: 600;
                            font-size: 13px;
                            color: #333;
                        }
                        .cv-entry-meta {
                            font-size: 12px;
                            color: #555;
                            font-style: italic;
                            margin: 2px 0;
                        }
                        .cv-entry-desc {
                            font-size: 12px;
                            color: #333;
                            line-height: 1.5;
                            margin: 4px 0 0 16px;
                        }
                    </style>
                </head>
                <body>
                    ${clone.outerHTML}
                    <script>
                        window.onload = function() {
                            window.print();
                            setTimeout(function() { window.close(); }, 1000);
                        };
                    <\/script>
                </body>
            </html>
        `);
        win.document.close();

        showNotification('Premium PDF generated successfully!', 'success');
    };

    // ===== NOTIFICATION SYSTEM =====
    const showNotification = (message, type = 'info') => {
        const existing = document.querySelector('.cv-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `cv-notification cv-notification-${type}`;
        notification.innerHTML = `
            <div class="cv-notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('cv-notification-hide');
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    };

    // ===== ADD NOTIFICATION STYLES =====
    const addNotificationStyles = () => {
        const style = document.createElement('style');
        style.textContent = `
            .cv-notification {
                position: fixed;
                bottom: 24px;
                right: 24px;
                z-index: 9999;
                padding: 16px 24px;
                border-radius: 12px;
                background: var(--bg-card);
                border: 1px solid var(--border-color);
                box-shadow: var(--shadow-lg);
                animation: slideUp 0.4s ease;
                max-width: 400px;
            }
            .cv-notification-content {
                display: flex;
                align-items: center;
                gap: 12px;
                font-weight: 500;
            }
            .cv-notification-success .cv-notification-content i {
                color: var(--success);
            }
            .cv-notification-error .cv-notification-content i {
                color: var(--error);
            }
            .cv-notification-info .cv-notification-content i {
                color: var(--info);
            }
            .cv-notification-hide {
                animation: slideDown 0.3s ease forwards;
            }
            @keyframes slideUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            @keyframes slideDown {
                from { opacity: 1; transform: translateY(0); }
                to { opacity: 0; transform: translateY(20px); }
            }
        `;
        document.head.appendChild(style);
    };

    // ===== INIT =====
    const init = () => {
        addNotificationStyles();
        loadDraft();
        setupPhotoUpload();
        setupLayoutButtons();
        setupSectionToggles();
        setupPersonalDetailsListeners(); // FIXED: Now uses 'input' events
        setupButtonListeners(); // FIXED: Certification button now works
        
        // Add initial entries if empty
        ['education', 'competency', 'workExperience', 'reference'].forEach(type => {
            const container = document.getElementById(type + 'Entries');
            if (container && container.querySelectorAll('.entry-item').length === 0) {
                const generators = {
                    education: getEducationFields,
                    competency: getCompetencyFields,
                    workExperience: getWorkExperienceFields,
                    reference: getReferenceFields
                };
                if (generators[type]) {
                    addEntry(type, generators[type]);
                }
            }
        });

        renderPreview();
    };

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

        // ===== DIRECT CERTIFICATION BUTTON FIX =====
    document.addEventListener('DOMContentLoaded', function() {
        console.log('Running direct certification button fix...');
        
        // Try to find the button
        const certBtn = document.getElementById('addCertificationBtn');
        
        if (certBtn) {
            console.log('✅ Found certification button via direct fix');
            
            // Remove all existing listeners
            const newBtn = certBtn.cloneNode(true);
            certBtn.parentNode.replaceChild(newBtn, certBtn);
            
            // Add click handler
            newBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('🔵 Certification button clicked from direct fix');
                
                // Get the container
                const container = document.getElementById('certificationEntries');
                if (!container) {
                    console.error('❌ Certification container not found');
                    return;
                }
                
                // Get the index
                const index = container.querySelectorAll('.entry-item').length;
                
                // Create the new entry
                const wrapper = document.createElement('div');
                wrapper.className = 'entry-item';
                wrapper.innerHTML = `
                    <div class="entry-header">
                        <span>Certification ${index + 1}</span>
                        <button type="button" class="entry-remove" onclick="removeEntry(this, 'certification')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="form-group">
                        <label>Certification Name</label>
                        <input type="text" data-field="name" placeholder="e.g. Project Management Professional" class="cv-input"/>
                    </div>
                    <div class="form-group">
                        <label>Issuing Body</label>
                        <input type="text" data-field="organization" placeholder="e.g. PMI" class="cv-input"/>
                    </div>
                    <div class="form-group">
                        <label>Year</label>
                        <input type="text" data-field="year" placeholder="e.g. 2025" class="cv-input"/>
                    </div>
                `;
                container.appendChild(wrapper);
                
                // Add listeners
                wrapper.querySelectorAll('input').forEach(el => {
                    el.addEventListener('input', function() {
                        collectFormData();
                        saveCVDraft();
                        renderPreview();
                    });
                });
                
                saveCVDraft();
                renderPreview();
                console.log('✅ Certification added successfully');
            });
            
            console.log('✅ Direct certification fix applied');
        } else {
            console.error('❌ Certification button not found in direct fix');
        }
    });

})();