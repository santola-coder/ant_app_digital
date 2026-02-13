import { defineStore } from 'pinia';
import { reactive, ref } from 'vue';

export const useCVStore = defineStore('cv', () => {
    const currentStep = ref(1);
    const selectedTemplate = ref('template1');
    const accentColor = ref('#2563eb');

    // --- COMPREHENSIVE CV DATA STATE ---
    const cvData = reactive({
        personal: {
            photo: null, // Base64
            fullName: '',
            title: '',
            email: '',
            phone: '',
            location: '', // e.g. "Paris, France"
            website: '',
            linkedin: '',
            summary: ''
        },
        // Arrays for dynamic lists
        experience: [],    // { title, company, location, startDate, endDate, current, description }
        education: [],     // { school, degree, field, startDate, endDate, description }
        skills: [],        // { name, level }
        languages: [],     // { name, proficiency }
        certifications: [],// { name, issuer, date }
        projects: [],      // { title, link, description }
        interests: ''      // Simple text or array
    });

    // --- ACTIONS ---
    const setTemplate = (id) => {
        selectedTemplate.value = id;
        currentStep.value = 2;
    };

    // Helper actions to manage lists
    const addItem = (section) => {
        if (section === 'experience') cvData.experience.push({ title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' });
        if (section === 'education') cvData.education.push({ school: '', degree: '', field: '', startDate: '', endDate: '', description: '' });
        if (section === 'skills') cvData.skills.push({ name: '', level: 'Expert' });
        if (section === 'languages') cvData.languages.push({ name: '', proficiency: 'Native' });
        if (section === 'certifications') cvData.certifications.push({ name: '', issuer: '', date: '' });
        if (section === 'projects') cvData.projects.push({ title: '', link: '', description: '' });
    };

    const removeItem = (section, index) => {
        cvData[section].splice(index, 1);
    };

    // Photo Handler
    const uploadPhoto = (file) => {
        const reader = new FileReader();
        reader.onload = (e) => cvData.personal.photo = e.target.result;
        reader.readAsDataURL(file);
    };

    return {
        currentStep, selectedTemplate, accentColor, cvData,
        setTemplate, addItem, removeItem, uploadPhoto
    };
});