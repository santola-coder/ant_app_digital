<template>
    <div class="container py-5 animate-slide-up">
        <div class="row justify-content-center">
            <div class="col-xl-9 col-lg-10">

                <div class="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <h2 class="fw-bold title-text mb-1">Edit Resume</h2>
                        <p class="text-muted mb-0">Fill in your details below.</p>
                    </div>
                    <button class="btn btn-back" @click="cvStore.currentStep = 1">
                        <i class="bi bi-arrow-left me-2"></i>Change Template
                    </button>
                </div>

                <div class="modern-card mb-5">
                    <div class="card-header-styled">
                        <div class="icon-badge"><i class="bi bi-person-fill"></i></div>
                        <h5 class="fw-bold m-0 title-text">Personal Details</h5>
                    </div>

                    <div class="card-body-styled">
                        <div class="upload-section mb-4">
                            <div class="avatar-wrapper">
                                <img v-if="cvStore.cvData.personal.photo" :src="cvStore.cvData.personal.photo"
                                    class="avatar-img">
                                <div v-else class="avatar-placeholder">
                                    <i class="bi bi-camera-fill"></i>
                                </div>
                            </div>
                            <div class="upload-controls">
                                <label class="btn btn-primary btn-sm rounded-pill px-4 shadow-sm">
                                    <i class="bi bi-upload me-2"></i>Upload Photo
                                    <input type="file" class="d-none" accept="image/*" @change="handleFile">
                                </label>
                                <p class="text-muted small mt-2 mb-0">Recommended: Square JPG/PNG, max 2MB.</p>
                            </div>
                        </div>

                        <div class="row g-4">
                            <div class="col-md-6">
                                <label class="form-label-styled">Full Name</label>
                                <input v-model="cvStore.cvData.personal.fullName" class="form-control-modern"
                                    placeholder="e.g. Sacha Dubois">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-styled">Job Title</label>
                                <input v-model="cvStore.cvData.personal.title" class="form-control-modern"
                                    placeholder="e.g. Senior Developer">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-styled">Email</label>
                                <div class="input-with-icon">
                                    <i class="bi bi-envelope"></i>
                                    <input v-model="cvStore.cvData.personal.email" type="email"
                                        class="form-control-modern ps-5" placeholder="name@example.com">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-styled">Phone</label>
                                <div class="input-with-icon">
                                    <i class="bi bi-telephone"></i>
                                    <input v-model="cvStore.cvData.personal.phone" type="tel"
                                        class="form-control-modern ps-5" placeholder="+1 234 567 890">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-styled">Location</label>
                                <input v-model="cvStore.cvData.personal.location" class="form-control-modern"
                                    placeholder="City, Country">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label-styled">Website / LinkedIn</label>
                                <input v-model="cvStore.cvData.personal.website" class="form-control-modern"
                                    placeholder="linkedin.com/in/username">
                            </div>
                            <div class="col-12">
                                <label class="form-label-styled">Professional Summary</label>
                                <textarea v-model="cvStore.cvData.personal.summary" class="form-control-modern" rows="3"
                                    placeholder="Write a short professional bio..."></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modern-card mb-5">
                    <div class="card-header-styled">
                        <div class="icon-badge"><i class="bi bi-briefcase-fill"></i></div>
                        <h5 class="fw-bold m-0 title-text">Work Experience</h5>
                    </div>

                    <div class="card-body-styled">
                        <transition-group name="fade-list">
                            <div v-for="(job, index) in cvStore.cvData.experience" :key="index" class="item-card mb-3">
                                <button class="btn-remove" @click="cvStore.removeItem('experience', index)">
                                    <i class="bi bi-trash"></i>
                                </button>
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Job Title</label>
                                        <input v-model="job.title" class="form-control-modern fw-bold"
                                            placeholder="Role">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Company</label>
                                        <input v-model="job.company" class="form-control-modern"
                                            placeholder="Company Name">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Start Date</label>
                                        <input v-model="job.startDate" class="form-control-modern"
                                            placeholder="MM/YYYY">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">End Date</label>
                                        <input v-model="job.endDate" class="form-control-modern"
                                            placeholder="MM/YYYY or Present" :disabled="job.current">
                                    </div>
                                    <div class="col-12">
                                        <div class="form-check form-switch">
                                            <input class="form-check-input" type="checkbox" v-model="job.current"
                                                :id="'current' + index">
                                            <label class="form-check-label small text-muted" :for="'current' + index">I
                                                currently work here</label>
                                        </div>
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label-styled">Description</label>
                                        <textarea v-model="job.description" class="form-control-modern" rows="2"
                                            placeholder="• Key responsibilities..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </transition-group>

                        <button class="btn-dashed" @click="cvStore.addItem('experience')">
                            <i class="bi bi-plus-circle me-2"></i>Add Position
                        </button>
                    </div>
                </div>

                <div class="modern-card mb-5">
                    <div class="card-header-styled">
                        <div class="icon-badge"><i class="bi bi-mortarboard-fill"></i></div>
                        <h5 class="fw-bold m-0 title-text">Education</h5>
                    </div>

                    <div class="card-body-styled">
                        <transition-group name="fade-list">
                            <div v-for="(edu, index) in cvStore.cvData.education" :key="index" class="item-card mb-3">
                                <button class="btn-remove" @click="cvStore.removeItem('education', index)"><i
                                        class="bi bi-trash"></i></button>
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label-styled">School</label>
                                        <input v-model="edu.school" class="form-control-modern fw-bold"
                                            placeholder="University">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Degree</label>
                                        <input v-model="edu.degree" class="form-control-modern"
                                            placeholder="Degree / Major">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Start Year</label>
                                        <input v-model="edu.startDate" class="form-control-modern" placeholder="YYYY">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">End Year</label>
                                        <input v-model="edu.endDate" class="form-control-modern" placeholder="YYYY">
                                    </div>
                                </div>
                            </div>
                        </transition-group>

                        <button class="btn-dashed" @click="cvStore.addItem('education')">
                            <i class="bi bi-plus-circle me-2"></i>Add Education
                        </button>
                    </div>
                </div>

                <div class="modern-card mb-5">
                    <div class="card-header-styled">
                        <div class="icon-badge"><i class="bi bi-kanban-fill"></i></div>
                        <h5 class="fw-bold m-0 title-text">Projects</h5>
                    </div>

                    <div class="card-body-styled">
                        <transition-group name="fade-list">
                            <div v-for="(proj, index) in cvStore.cvData.projects" :key="index" class="item-card mb-3">
                                <button class="btn-remove" @click="cvStore.removeItem('projects', index)"><i
                                        class="bi bi-trash"></i></button>
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Project Title</label>
                                        <input v-model="proj.title" class="form-control-modern fw-bold"
                                            placeholder="Project Name">
                                    </div>
                                    <div class="col-md-6">
                                        <label class="form-label-styled">Link (Optional)</label>
                                        <input v-model="proj.link" class="form-control-modern"
                                            placeholder="github.com/project">
                                    </div>
                                    <div class="col-12">
                                        <label class="form-label-styled">Description</label>
                                        <textarea v-model="proj.description" class="form-control-modern" rows="2"
                                            placeholder="Briefly describe the project..."></textarea>
                                    </div>
                                </div>
                            </div>
                        </transition-group>

                        <button class="btn-dashed" @click="cvStore.addItem('projects')">
                            <i class="bi bi-plus-circle me-2"></i>Add Project
                        </button>
                    </div>
                </div>

                <div class="row g-4 mb-5">
                    <div class="col-md-6">
                        <div class="modern-card h-100">
                            <div class="card-header-styled">
                                <div class="icon-badge"><i class="bi bi-tools"></i></div>
                                <h6 class="fw-bold m-0 title-text">Skills</h6>
                            </div>
                            <div class="card-body-styled">
                                <div v-for="(skill, index) in cvStore.cvData.skills" :key="index"
                                    class="d-flex gap-2 mb-2">
                                    <input v-model="skill.name" class="form-control-modern" placeholder="Skill Name">
                                    <select v-model="skill.level" class="form-select-modern" style="width: 110px;">
                                        <option>Expert</option>
                                        <option>Advanced</option>
                                        <option>Intermediate</option>
                                    </select>
                                    <button class="btn-icon-danger" @click="cvStore.removeItem('skills', index)"><i
                                            class="bi bi-x-lg"></i></button>
                                </div>
                                <button class="btn-dashed mt-2 py-2 small-btn" @click="cvStore.addItem('skills')">+ Add
                                    Skill</button>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6">
                        <div class="modern-card h-100">
                            <div class="card-header-styled">
                                <div class="icon-badge"><i class="bi bi-translate"></i></div>
                                <h6 class="fw-bold m-0 title-text">Languages</h6>
                            </div>
                            <div class="card-body-styled">
                                <div v-for="(lang, index) in cvStore.cvData.languages" :key="index"
                                    class="d-flex gap-2 mb-2">
                                    <input v-model="lang.name" class="form-control-modern" placeholder="Language">
                                    <select v-model="lang.proficiency" class="form-select-modern" style="width: 110px;">
                                        <option>Native</option>
                                        <option>Fluent</option>
                                        <option>Basic</option>
                                    </select>
                                    <button class="btn-icon-danger" @click="cvStore.removeItem('languages', index)"><i
                                            class="bi bi-x-lg"></i></button>
                                </div>
                                <button class="btn-dashed mt-2 py-2 small-btn" @click="cvStore.addItem('languages')">+
                                    Add Language</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="modern-card mb-5">
                    <div class="card-body-styled p-4">
                        <h6 class="fw-bold mb-3 title-text"><i class="bi bi-heart-fill text-primary me-2"></i>Interests
                        </h6>
                        <textarea v-model="cvStore.cvData.interests" class="form-control-modern" rows="2"
                            placeholder="e.g. Photography, Running..."></textarea>
                    </div>
                </div>

                <div class="d-flex justify-content-end pb-5 align-items-center gap-3">
                    <span class="text-muted small">Step 2 of 3</span>
                    <button class="btn btn-primary btn-lg rounded-pill px-5 shadow-lg fw-bold"
                        @click="cvStore.currentStep = 3">
                        Preview & Download <i class="bi bi-arrow-right ms-2"></i>
                    </button>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { useCVStore } from '@/stores/cv';
const cvStore = useCVStore();

const handleFile = (event) => {
    const file = event.target.files[0];
    if (file) cvStore.uploadPhoto(file);
}
</script>

<style scoped>
/* =========================================
   THEME VARIABLES & TYPOGRAPHY
   ========================================= */
.title-text {
    color: var(--color-text);
}

.text-muted {
    color: var(--text-muted) !important;
}

/* =========================================
   MODERN CARD STYLING (Distinct Borders)
   ========================================= */
.modern-card {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    /* Visible Border */
    border-radius: 16px;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
    /* Subtle shadow for depth */
    overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
}

.modern-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08);
}

.card-header-styled {
    padding: 15px 25px;
    background-color: var(--input-bg);
    /* Slight contrast for header */
    border-bottom: 1px solid var(--border-color);
    display: flex;
    align-items: center;
    gap: 12px;
}

.icon-badge {
    width: 32px;
    height: 32px;
    background-color: var(--color-primary);
    color: white;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.9rem;
}

.card-body-styled {
    padding: 25px;
}

/* =========================================
   INPUT FIELDS (Solid & Crisp)
   ========================================= */
.form-label-styled {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: var(--text-muted);
    margin-bottom: 6px;
    display: block;
}

.form-control-modern {
    width: 100%;
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    /* Defined border */
    border-radius: 8px;
    padding: 10px 12px;
    color: var(--color-text);
    font-size: 0.95rem;
    transition: all 0.2s ease;
}

.form-control-modern:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    outline: none;
}

.form-select-modern {
    background-color: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    padding: 8px;
    color: var(--color-text);
    font-size: 0.9rem;
}

/* Input Icons */
.input-with-icon {
    position: relative;
}

.input-with-icon i {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-muted);
}

/* =========================================
   LIST ITEMS ("Cards inside Cards")
   ========================================= */
.item-card {
    background-color: var(--input-bg);
    /* Distinct background for items */
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 20px;
    position: relative;
    transition: border-color 0.2s;
}

.item-card:hover {
    border-color: var(--color-primary);
}

/* Remove Button (Top Right) */
.btn-remove {
    position: absolute;
    top: 12px;
    right: 12px;
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: #dc3545;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
}

.btn-remove:hover {
    background: #dc3545;
    color: white;
    border-color: #dc3545;
}

/* =========================================
   BUTTONS
   ========================================= */
.btn-back {
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-muted);
    padding: 8px 20px;
    border-radius: 50px;
    font-weight: 500;
    transition: all 0.2s;
}

.btn-back:hover {
    background: var(--input-bg);
    color: var(--color-text);
}

.btn-dashed {
    width: 100%;
    padding: 12px;
    background: transparent;
    border: 2px dashed var(--border-color);
    border-radius: 12px;
    color: var(--color-primary);
    font-weight: 600;
    transition: all 0.2s;
}

.btn-dashed:hover {
    border-color: var(--color-primary);
    background-color: rgba(var(--color-primary-rgb), 0.05);
}

.small-btn {
    font-size: 0.85rem;
    padding: 8px;
}

.btn-icon-danger {
    background: transparent;
    border: none;
    color: #dc3545;
    width: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    transition: background 0.2s;
}

.btn-icon-danger:hover {
    background: rgba(220, 53, 69, 0.1);
}

/* =========================================
   PHOTO UPLOAD
   ========================================= */
.upload-section {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 15px;
    border: 1px dashed var(--border-color);
    border-radius: 12px;
    background-color: var(--input-bg);
}

.avatar-wrapper {
    width: 70px;
    height: 70px;
    flex-shrink: 0;
    background: var(--card-bg);
    border-radius: 50%;
    border: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.avatar-placeholder {
    font-size: 1.5rem;
    color: var(--text-muted);
    opacity: 0.5;
}

/* =========================================
   ANIMATIONS
   ========================================= */
.animate-slide-up {
    animation: slideUp 0.5s ease-out forwards;
}

@keyframes slideUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-list-enter-active,
.fade-list-leave-active {
    transition: all 0.3s ease;
}

.fade-list-enter-from,
.fade-list-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>