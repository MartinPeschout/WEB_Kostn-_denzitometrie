/**
 * Booking System JavaScript
 * Multi-step booking form with calendar and time selection
 */

(function() {
    'use strict';

    // Booking state
    const bookingState = {
        currentStep: 1,
        maxStep: 4,
        selectedService: null,
        selectedDate: null,
        selectedTime: null,
        formData: {},
        availableSlots: {}
    };

    // Service data
    const services = {
        'dexa-basic': {
            name: 'DEXA scan - základní',
            description: 'Měření hustoty kostí páteře a kyčlí',
            duration: 15,
            price: 1200
        },
        'dexa-full': {
            name: 'DEXA scan - celotělový',
            description: 'Kompletní vyšetření včetně tělesného složení',
            duration: 25,
            price: 1800
        },
        'consultation': {
            name: 'Lékařská konzultace',
            description: 'Rozbor výsledků a doporučení léčby',
            duration: 30,
            price: 1000
        },
        'package': {
            name: 'Kompletní balíček',
            description: 'DEXA scan + konzultace + doporučení',
            duration: 45,
            price: 2500
        }
    };

    // Calendar functionality
    const calendar = {
        currentMonth: new Date().getMonth(),
        currentYear: new Date().getFullYear(),
        selectedDate: null,

        init() {
            this.renderCalendar();
            this.initEventListeners();
            this.generateAvailableSlots();
        },

        initEventListeners() {
            const prevBtn = document.getElementById('prevMonth');
            const nextBtn = document.getElementById('nextMonth');

            if (prevBtn) {
                prevBtn.addEventListener('click', () => {
                    this.currentMonth--;
                    if (this.currentMonth < 0) {
                        this.currentMonth = 11;
                        this.currentYear--;
                    }
                    this.renderCalendar();
                });
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', () => {
                    this.currentMonth++;
                    if (this.currentMonth > 11) {
                        this.currentMonth = 0;
                        this.currentYear++;
                    }
                    this.renderCalendar();
                });
            }
        },

        renderCalendar() {
            const monthNames = [
                'Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen',
                'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'
            ];

            const currentMonthElement = document.getElementById('currentMonth');
            if (currentMonthElement) {
                currentMonthElement.textContent = `${monthNames[this.currentMonth]} ${this.currentYear}`;
            }

            const calendarDays = document.getElementById('calendarDays');
            if (!calendarDays) return;

            calendarDays.innerHTML = '';

            const firstDay = new Date(this.currentYear, this.currentMonth, 1);
            const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
            const startDate = new Date(firstDay);
            startDate.setDate(startDate.getDate() - (firstDay.getDay() + 6) % 7);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            for (let i = 0; i < 42; i++) {
                const date = new Date(startDate);
                date.setDate(startDate.getDate() + i);

                const dayElement = document.createElement('div');
                dayElement.className = 'calendar-day';
                dayElement.textContent = date.getDate();

                const isCurrentMonth = date.getMonth() === this.currentMonth;
                const isPastDate = date < today;
                const isWeekend = date.getDay() === 0 || date.getDay() === 6;
                const dateString = this.formatDate(date);

                if (!isCurrentMonth) {
                    dayElement.classList.add('other-month');
                } else if (isPastDate) {
                    dayElement.classList.add('unavailable');
                } else if (isWeekend) {
                    dayElement.classList.add('unavailable');
                } else {
                    dayElement.classList.add('available');
                    dayElement.addEventListener('click', () => this.selectDate(date));
                }

                if (this.selectedDate && this.formatDate(this.selectedDate) === dateString) {
                    dayElement.classList.add('selected');
                }

                calendarDays.appendChild(dayElement);
            }
        },

        selectDate(date) {
            this.selectedDate = date;
            bookingState.selectedDate = date;
            this.renderCalendar();
            this.renderTimeSlots(date);
            
            // Update selected datetime display
            const selectedDatetime = document.getElementById('selectedDatetime');
            const selectedDateElement = document.getElementById('selectedDate');
            
            if (selectedDateElement) {
                selectedDateElement.textContent = this.formatDateDisplay(date);
            }
            
            if (selectedDatetime) {
                selectedDatetime.style.display = 'block';
            }
        },

        renderTimeSlots(date) {
            const timeSlots = document.getElementById('timeSlots');
            if (!timeSlots) return;

            const dateString = this.formatDate(date);
            const slots = this.getAvailableTimes(dateString);

            timeSlots.innerHTML = '';

            if (slots.length === 0) {
                const noSlots = document.createElement('p');
                noSlots.textContent = 'Pro vybraný den nejsou dostupné žádné termíny';
                noSlots.className = 'no-date-selected';
                timeSlots.appendChild(noSlots);
                return;
            }

            slots.forEach(time => {
                const slotElement = document.createElement('button');
                slotElement.type = 'button';
                slotElement.className = 'time-slot';
                slotElement.textContent = time;
                slotElement.addEventListener('click', () => this.selectTime(time));
                timeSlots.appendChild(slotElement);
            });
        },

        selectTime(time) {
            // Remove selection from all time slots
            document.querySelectorAll('.time-slot').forEach(slot => {
                slot.classList.remove('selected');
            });

            // Add selection to clicked slot
            event.target.classList.add('selected');
            
            bookingState.selectedTime = time;
            
            // Update selected datetime display
            const selectedTimeElement = document.getElementById('selectedTime');
            if (selectedTimeElement) {
                selectedTimeElement.textContent = time;
            }

            // Enable next button
            const nextButton = document.getElementById('dateTimeNext');
            if (nextButton) {
                nextButton.disabled = false;
            }
        },

        generateAvailableSlots() {
            const today = new Date();
            const endDate = new Date();
            endDate.setMonth(endDate.getMonth() + 3);

            const timeSlots = [
                '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
                '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
                '15:00', '15:30', '16:00', '16:30'
            ];

            for (let d = new Date(today); d <= endDate; d.setDate(d.getDate() + 1)) {
                const dateString = this.formatDate(d);
                const isWeekend = d.getDay() === 0 || d.getDay() === 6;
                
                if (!isWeekend) {
                    // Randomly make some slots unavailable for demo
                    const availableSlots = timeSlots.filter(() => Math.random() > 0.3);
                    bookingState.availableSlots[dateString] = availableSlots;
                }
            }
        },

        getAvailableTimes(dateString) {
            return bookingState.availableSlots[dateString] || [];
        },

        formatDate(date) {
            return date.toISOString().split('T')[0];
        },

        formatDateDisplay(date) {
            const days = ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
            const months = [
                'ledna', 'února', 'března', 'dubna', 'května', 'června',
                'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'
            ];

            const dayName = days[date.getDay()];
            const day = date.getDate();
            const month = months[date.getMonth()];
            const year = date.getFullYear();

            return `${dayName} ${day}. ${month} ${year}`;
        }
    };

    // Step navigation
    const stepNavigation = {
        init() {
            this.updateProgressIndicator();
        },

        nextStep() {
            if (!this.validateCurrentStep()) {
                return;
            }

            if (bookingState.currentStep < bookingState.maxStep) {
                this.hideCurrentStep();
                bookingState.currentStep++;
                this.showCurrentStep();
                this.updateProgressIndicator();
                
                // Update summary on confirmation step
                if (bookingState.currentStep === 4) {
                    this.updateSummary();
                }
            }
        },

        prevStep() {
            if (bookingState.currentStep > 1) {
                this.hideCurrentStep();
                bookingState.currentStep--;
                this.showCurrentStep();
                this.updateProgressIndicator();
            }
        },

        hideCurrentStep() {
            const currentStepElement = document.querySelector(`.form-step[data-step="${bookingState.currentStep}"]`);
            if (currentStepElement) {
                currentStepElement.classList.remove('active');
            }
        },

        showCurrentStep() {
            const stepElement = document.querySelector(`.form-step[data-step="${bookingState.currentStep}"]`);
            if (stepElement) {
                stepElement.classList.add('active');
                // Scroll to top of form
                stepElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        },

        updateProgressIndicator() {
            document.querySelectorAll('.progress-step').forEach((step, index) => {
                const stepNumber = index + 1;
                step.classList.remove('active', 'completed');
                
                if (stepNumber < bookingState.currentStep) {
                    step.classList.add('completed');
                } else if (stepNumber === bookingState.currentStep) {
                    step.classList.add('active');
                }
            });
        },

        validateCurrentStep() {
            switch (bookingState.currentStep) {
                case 1:
                    const selectedService = document.querySelector('input[name="service"]:checked');
                    if (!selectedService) {
                        this.showError('Prosím vyberte typ vyšetření.');
                        return false;
                    }
                    bookingState.selectedService = selectedService.value;
                    break;

                case 2:
                    if (!bookingState.selectedDate || !bookingState.selectedTime) {
                        this.showError('Prosím vyberte datum a čas vyšetření.');
                        return false;
                    }
                    break;

                case 3:
                    return this.validatePersonalInfo();

                case 4:
                    const termsAccepted = document.getElementById('termsAccepted');
                    if (!termsAccepted.checked) {
                        this.showError('Musíte souhlasit s podmínkami užití.');
                        return false;
                    }
                    break;
            }
            return true;
        },

        validatePersonalInfo() {
            const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'birthDate'];
            let isValid = true;

            requiredFields.forEach(fieldName => {
                const field = document.getElementById(fieldName);
                if (!field.value.trim()) {
                    field.classList.add('error');
                    isValid = false;
                } else {
                    field.classList.remove('error');
                }
            });

            // Email validation
            const emailField = document.getElementById('email');
            if (emailField.value && !this.isValidEmail(emailField.value)) {
                emailField.classList.add('error');
                isValid = false;
            }

            if (!isValid) {
                this.showError('Prosím vyplňte všechna povinná pole správně.');
            }

            return isValid;
        },

        isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },

        showError(message) {
            if (window.DenziCareUtils && window.DenziCareUtils.showNotification) {
                window.DenziCareUtils.showNotification(message, 'error');
            } else {
                alert(message);
            }
        },

        updateSummary() {
            // Service summary
            const serviceElement = document.getElementById('summaryService');
            if (serviceElement && bookingState.selectedService) {
                const service = services[bookingState.selectedService];
                serviceElement.innerHTML = `
                    <strong>${service.name}</strong><br>
                    ${service.description}<br>
                    <small>Trvání: ${service.duration} minut</small>
                `;
            }

            // DateTime summary
            const dateTimeElement = document.getElementById('summaryDateTime');
            if (dateTimeElement && bookingState.selectedDate && bookingState.selectedTime) {
                const formattedDate = calendar.formatDateDisplay(bookingState.selectedDate);
                dateTimeElement.innerHTML = `
                    <strong>${formattedDate}</strong><br>
                    ${bookingState.selectedTime}
                `;
            }

            // Contact summary
            const contactElement = document.getElementById('summaryContact');
            if (contactElement) {
                const firstName = document.getElementById('firstName').value;
                const lastName = document.getElementById('lastName').value;
                const email = document.getElementById('email').value;
                const phone = document.getElementById('phone').value;
                
                contactElement.innerHTML = `
                    <strong>${firstName} ${lastName}</strong><br>
                    ${email}<br>
                    ${phone}
                `;
            }

            // Price summary
            const priceElement = document.getElementById('summaryPrice');
            if (priceElement && bookingState.selectedService) {
                const service = services[bookingState.selectedService];
                priceElement.innerHTML = `<strong>${service.price.toLocaleString()} Kč</strong>`;
            }
        }
    };

    // Form handling
    const formHandler = {
        init() {
            const form = document.getElementById('bookingForm');
            if (form) {
                form.addEventListener('submit', this.handleSubmit.bind(this));
            }
        },

        async handleSubmit(e) {
            e.preventDefault();

            if (!stepNavigation.validateCurrentStep()) {
                return;
            }

            const formData = this.collectFormData();
            
            try {
                await this.submitBooking(formData);
                this.showSuccess();
            } catch (error) {
                console.error('Booking submission error:', error);
                stepNavigation.showError('Došlo k chybě při odesílání objednávky. Zkuste to prosím znovu.');
            }
        },

        collectFormData() {
            const formData = {
                service: bookingState.selectedService,
                serviceDetails: services[bookingState.selectedService],
                date: bookingState.selectedDate,
                time: bookingState.selectedTime,
                personalInfo: {
                    firstName: document.getElementById('firstName').value,
                    lastName: document.getElementById('lastName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    birthDate: document.getElementById('birthDate').value,
                    insurance: document.getElementById('insurance').value,
                    referringDoctor: document.getElementById('referringDoctor').value,
                    medicalHistory: document.getElementById('medicalHistory').value,
                    previousExam: document.querySelector('input[name="previousExam"]:checked')?.value,
                    contactPreference: document.querySelector('input[name="contactPreference"]:checked').value,
                    notes: document.getElementById('notes').value
                },
                newsletter: document.querySelector('input[name="newsletter"]:checked')?.value === 'yes',
                timestamp: new Date().toISOString()
            };

            return formData;
        },

        async submitBooking(formData) {
            // In a real application, this would send data to your backend
            return new Promise((resolve) => {
                setTimeout(() => {
                    console.log('Booking submitted:', formData);
                    
                    // Store in localStorage for demo purposes
                    const bookings = JSON.parse(localStorage.getItem('denzicare_bookings') || '[]');
                    bookings.push({
                        id: Date.now(),
                        ...formData
                    });
                    localStorage.setItem('denzicare_bookings', JSON.stringify(bookings));
                    
                    resolve();
                }, 2000);
            });
        },

        showSuccess() {
            const form = document.querySelector('.booking-form');
            const success = document.getElementById('bookingSuccess');
            
            if (form) form.style.display = 'none';
            if (success) success.style.display = 'block';

            // Scroll to success message
            if (success) {
                success.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // Send confirmation email simulation
            this.sendConfirmationEmail();
        },

        sendConfirmationEmail() {
            // In a real application, this would trigger an email
            console.log('Confirmation email would be sent');
            
            if (window.DenziCareUtils && window.DenziCareUtils.showNotification) {
                setTimeout(() => {
                    window.DenziCareUtils.showNotification(
                        'Potvrzovací email byl odeslán na vaši emailovou adresu.',
                        'success'
                    );
                }, 1000);
            }
        }
    };

    // URL parameters handling
    const urlParams = {
        init() {
            const params = new URLSearchParams(window.location.search);
            const service = params.get('service');
            
            if (service && services[service]) {
                // Pre-select service if specified in URL
                setTimeout(() => {
                    const serviceInput = document.querySelector(`input[name="service"][value="${service}"]`);
                    if (serviceInput) {
                        serviceInput.checked = true;
                        bookingState.selectedService = service;
                    }
                }, 100);
            }
        }
    };

    // Accessibility enhancements
    const accessibility = {
        init() {
            this.addKeyboardNavigation();
            this.addAriaLabels();
        },

        addKeyboardNavigation() {
            // Add keyboard navigation for calendar
            document.addEventListener('keydown', (e) => {
                if (e.target.classList.contains('calendar-day') && e.target.classList.contains('available')) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.target.click();
                    }
                }
            });

            // Add keyboard navigation for time slots
            document.addEventListener('keydown', (e) => {
                if (e.target.classList.contains('time-slot')) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.target.click();
                    }
                }
            });
        },

        addAriaLabels() {
            // Add ARIA labels to interactive elements
            const serviceOptions = document.querySelectorAll('.service-option input');
            serviceOptions.forEach((input, index) => {
                input.setAttribute('aria-describedby', `service-description-${index}`);
            });

            // Add ARIA live region for step updates
            const progressIndicator = document.getElementById('progressIndicator');
            if (progressIndicator) {
                progressIndicator.setAttribute('aria-live', 'polite');
            }
        }
    };

    // Initialize everything when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        calendar.init();
        stepNavigation.init();
        formHandler.init();
        urlParams.init();
        accessibility.init();

        // Add global functions for template use
        window.nextStep = () => stepNavigation.nextStep();
        window.prevStep = () => stepNavigation.prevStep();

        console.log('Booking system initialized');
    });

})();