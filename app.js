// MMMUT Hostel Directory Application with Google OAuth Integration
class HostelDirectoryApp {
    constructor() {
        this.currentView = 'landing';
        this.currentStep = 1;
        this.totalSteps = 4;
        this.currentHostel = null;
        this.formData = {};
        this.currentUser = null;
        this.isAdmin = false;
        this.adminEmail = '2024021271@mmmut.ac.in';
        
        // Data structures
        this.pendingSubmissions = [];
        this.editRequests = [];
        this.deleteRequests = [];
        this.duplicateAttempts = [];
        
        // Initialize members data from provided JSON
        this.members = this.initializeMembers();
        this.sortMembers();
        
        // Google Auth initialization
        this.initializeGoogleAuth();
    }

    initializeMembers() {
        const membersData = [
            {
                "id": "2024021255",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 23,
                "name": "Saksham Agrawal",
                "branch": "CSE",
                "roll_number": "2024021255",
                "email": "2024021255@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "https://www.linkedin.com/in/saksham-agr05",
                "instagram": "",
                "phone": "9936609276",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 22:31:20",
                "submitted_by_email": "2024021255@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021271",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 20,
                "name": "Siddhant Singh",
                "branch": "CSE",
                "roll_number": "2024021271",
                "email": "2024021271@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "",
                "phone": "7307505671",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 22:35:48",
                "submitted_by_email": "2024021271@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021254",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 9,
                "name": "Saharsh Vijay Singh",
                "branch": "CE",
                "roll_number": "2024021254",
                "email": "2024021254@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "8090420635",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 22:36:15",
                "submitted_by_email": "2024021254@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041156",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 2,
                "name": "Shrey Nayak",
                "branch": "ECE",
                "roll_number": "2024041156",
                "email": "2024041156@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "",
                "phone": "9559232090",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 22:52:19",
                "submitted_by_email": "2024041156@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021064",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 1,
                "name": "Shalu Kumari",
                "branch": "CSE",
                "roll_number": "2024021064",
                "email": "2024021064@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "7981725239",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 23:04:50",
                "submitted_by_email": "2024021064@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021061",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 6,
                "name": "Satyam Kumar Mishra",
                "branch": "CSE",
                "roll_number": "2024021061",
                "email": "2024021061@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "",
                "phone": "8009471230",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 23:15:08",
                "submitted_by_email": "2024021061@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024011109",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 23,
                "name": "Amrit Singh",
                "branch": "CE",
                "roll_number": "2024011109",
                "email": "2024011109@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "9919682120",
                "tagline": "Very good वेबसाइट",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-20 23:46:27",
                "submitted_by_email": "2024011109@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021313",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 30,
                "name": "Anushka Chaudhary",
                "branch": "CSE",
                "roll_number": "2024021313",
                "email": "2024021313@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "https://www.linkedin.com/in/anushka-chaudhary-2b371b316/",
                "instagram": "",
                "phone": "6386530281",
                "tagline": "na",
                "developer_message": "na",
                "is_approved": true,
                "created_at": "2025-08-21 00:22:35",
                "submitted_by_email": "2024021313@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041139",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 43,
                "name": "Mukesh Gond",
                "branch": "ECE",
                "roll_number": "2024041139",
                "email": "2024041139@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "7800011273",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 11:56:36",
                "submitted_by_email": "2024041139@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021260",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 20,
                "name": "Satyam Mishra",
                "branch": "CSE",
                "roll_number": "2024021260",
                "email": "2024021260@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "pandit_satyam_19",
                "phone": "8528914451",
                "tagline": "Lucifer lived there",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 12:01:37",
                "submitted_by_email": "2024021260@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024051055",
                "hostel": "Tilak",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 8,
                "name": "Sunny Chaudhary",
                "branch": "ME",
                "roll_number": "2024051055",
                "email": "2024051055@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "https://www.linkedin.com/in/sunny-chaudhary",
                "instagram": "Sunny_chaudhary97",
                "phone": "7017594272",
                "tagline": "Na",
                "developer_message": "Na",
                "is_approved": true,
                "created_at": "2025-08-21 12:15:17",
                "submitted_by_email": "2024051055@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024011121",
                "hostel": "Tilak",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 7,
                "name": "Ayush Singh",
                "branch": "CE",
                "roll_number": "2024011121",
                "email": "2024011121@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "https://www.linkedin.com/in/ayush-singh-761956307",
                "instagram": "_ayush_singh_0009",
                "phone": "8603293131",
                "tagline": "Awesome",
                "developer_message": "Done",
                "is_approved": true,
                "created_at": "2025-08-21 12:22:08",
                "submitted_by_email": "2024011121@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021162",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 9,
                "name": "Shreya Singh",
                "branch": "CSE",
                "roll_number": "2024021162",
                "email": "2024021162@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "shreya.singh945",
                "phone": "",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 12:40:38",
                "submitted_by_email": "2024021162@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041222",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 68,
                "name": "Divyansh Mishra",
                "branch": "ECE",
                "roll_number": "2024041222",
                "email": "2024041222@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "https://www.instagram.com/theodoredivyansh",
                "phone": "6394735709",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 12:50:19",
                "submitted_by_email": "2024041222@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041026",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 2,
                "name": "Harshika Gautam",
                "branch": "ECE",
                "roll_number": "2024041026",
                "email": "2024041026@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "_.harshikagautam._",
                "phone": "",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 12:59:00",
                "submitted_by_email": "2024041026@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041002",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 45,
                "name": "Abhishek Gautam",
                "branch": "ECE",
                "roll_number": "2024041002",
                "email": "2024041002@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "abhishekgautam22",
                "phone": "8299669467",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 13:20:05",
                "submitted_by_email": "2024041002@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021108",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 11,
                "name": "Anjali Chaudhary",
                "branch": "CSE",
                "roll_number": "2024021108",
                "email": "2024021108@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "_anjali_.chaudhary_",
                "phone": "",
                "tagline": "",
                "developer_message": "It's actually a very nice idea.....Appreciable....",
                "is_approved": true,
                "created_at": "2025-08-21 13:28:55",
                "submitted_by_email": "2024021108@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041359",
                "hostel": "NGH",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 32,
                "name": "Sonakshi Kumari",
                "branch": "ECE(IOT)",
                "roll_number": "2024041359",
                "email": "2024041359@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "",
                "phone": "6204875191",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 13:35:50",
                "submitted_by_email": "2024041359@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021334",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 28,
                "name": "Om Mishra",
                "branch": "CSE",
                "roll_number": "2024021334",
                "email": "2024021334@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "https://www.linkedin.com/in/om-mishra-2293b4337",
                "instagram": "om_mishra1622",
                "phone": "9120796797",
                "tagline": "Heyy... Juniors",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 14:59:48",
                "submitted_by_email": "2024021334@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041205",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 14,
                "name": "Akshat Verma",
                "branch": "ECE",
                "roll_number": "2024041205",
                "email": "2024041205@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "8756369600",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 21:30:28",
                "submitted_by_email": "2024041205@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041033",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "F",
                "room_number": 14,
                "name": "Kunwar Vinay Pratap Singh",
                "branch": "ECE",
                "roll_number": "2024041033",
                "email": "2024041033@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "",
                "phone": "7394844213",
                "tagline": "Good work",
                "developer_message": "Tagda bhai",
                "is_approved": true,
                "created_at": "2025-08-21 21:32:09",
                "submitted_by_email": "2024041033@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024011156",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 4,
                "name": "Shivam Singh",
                "branch": "CE",
                "roll_number": "2024011156",
                "email": "2024011156@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "8318788435",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-21 23:35:32",
                "submitted_by_email": "2024011156@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021248",
                "hostel": "Tagore",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 42,
                "name": "Rajat Yadav",
                "branch": "CSE",
                "roll_number": "2024021248",
                "email": "2024021248@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "",
                "instagram": "yrajat01",
                "phone": "7317717704",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-22 00:05:39",
                "submitted_by_email": "2024021248@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024021168",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 59,
                "name": "Suraj Verma",
                "branch": "CSE",
                "roll_number": "2024021168",
                "email": "2024021168@mmmut.ac.in",
                "show_roll_number": false,
                "linkedin": "",
                "instagram": "",
                "phone": "8218566592",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-22 00:14:22",
                "submitted_by_email": "2024021168@mmmut.ac.in",
                "status": "approved"
            },
            {
                "id": "2024041309",
                "hostel": "VS",
                "batch": "2024-2028",
                "room_code": "G",
                "room_number": 49,
                "name": "Akshat Mishra",
                "branch": "ECE(IOT)",
                "roll_number": "2024041309",
                "email": "2024041309@mmmut.ac.in",
                "show_roll_number": true,
                "linkedin": "https://www.linkedin.com/in/akshat-mishra-b65a09264",
                "instagram": "https://www.instagram.com/akshat_d_mishra",
                "phone": "7565092179",
                "tagline": "",
                "developer_message": "",
                "is_approved": true,
                "created_at": "2025-08-22 22:56:52",
                "submitted_by_email": "2024041309@mmmut.ac.in",
                "status": "approved"
            }
        ];

        return membersData.map(member => ({
            ...member,
            id: parseInt(member.id) || Date.now() + Math.random()
        }));
    }

    // Google Auth Integration
    initializeGoogleAuth() {
        // Wait for gapi to load
        if (typeof gapi !== 'undefined') {
            gapi.load('auth2', () => {
                gapi.auth2.init({
                    client_id: '921586805172-7hkusv2rcloehpviv547dhd5mhi910ci.apps.googleusercontent.com'
                }).then(() => {
                    console.log('Google Auth initialized successfully');
                }).catch((error) => {
                    console.error('Google Auth initialization failed:', error);
                });
            });
        } else {
            // Retry after a short delay if gapi is not loaded yet
            setTimeout(() => this.initializeGoogleAuth(), 1000);
        }
    }

    validateMMMUTEmail(email) {
        if (!email || !email.endsWith('@mmmut.ac.in')) {
            return false;
        }
        const rollNumber = email.split('@')[0];
        return /^\d{10}$/.test(rollNumber);
    }

    extractRollNumber(email) {
        return email.split('@')[0];
    }

    calculateBatch(rollNumber) {
        const startYear = rollNumber.substring(0, 4);
        return `${startYear}-${parseInt(startYear) + 4}`;
    }

    checkAdminStatus(email) {
        return email === this.adminEmail;
    }

    sortMembers() {
        // Sort members by room number (ascending), then by room code (F before G)
        this.members.sort((a, b) => {
            if (a.room_number !== b.room_number) {
                return a.room_number - b.room_number;
            }
            return a.room_code.localeCompare(b.room_code);
        });
    }

    init() {
        this.setupEventListeners();
        this.renderHostelCards();
        this.updateStats();
        this.populateBranchFilter();
        this.updateFormStep();
        this.updateAuthUI();
    }

    setupEventListeners() {
        // Navigation toggle for mobile
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }

        // Navigation links
        document.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Handle data-view elements
            if (e.target.hasAttribute('data-view')) {
                const viewName = e.target.getAttribute('data-view');
                const hostelName = e.target.getAttribute('data-hostel');
                
                // Check if login is required
                if ((viewName === 'registration' || viewName === 'profile') && !this.currentUser) {
                    this.showToast('warning', 'Sign In Required', 'Please sign in with your @mmmut.ac.in Google account to continue');
                    return;
                }
                
                this.showView(viewName, hostelName);
                return;
            }
            
            // Handle navigation links
            if (e.target.classList.contains('nav-link')) {
                const viewName = e.target.getAttribute('data-view');
                
                if ((viewName === 'registration' || viewName === 'profile') && !this.currentUser) {
                    this.showToast('warning', 'Sign In Required', 'Please sign in with your @mmmut.ac.in Google account to continue');
                    return;
                }
                
                this.showView(viewName);
                return;
            }
        });

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.logout();
            });
        }

        // Form submission
        const form = document.getElementById('registration-form');
        if (form) {
            form.addEventListener('submit', this.handleFormSubmit.bind(this));
        }

        // Roll number duplicate checking
        const rollNumberInput = document.getElementById('roll-number-input');
        if (rollNumberInput) {
            rollNumberInput.addEventListener('input', this.checkDuplicateRollNumber.bind(this));
        }

        // Profile actions
        const editProfileBtn = document.getElementById('edit-profile-btn');
        const deleteProfileBtn = document.getElementById('delete-profile-btn');
        
        if (editProfileBtn) {
            editProfileBtn.addEventListener('click', () => this.requestProfileEdit());
        }
        
        if (deleteProfileBtn) {
            deleteProfileBtn.addEventListener('click', () => this.requestProfileDeletion());
        }

        // Search and filter functionality
        const searchInput = document.getElementById('member-search');
        if (searchInput) {
            let searchTimeout;
            searchInput.addEventListener('input', () => {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(() => this.handleSearch(), 300);
            });
        }

        const branchFilter = document.getElementById('branch-filter');
        if (branchFilter) {
            branchFilter.addEventListener('change', this.handleFilter.bind(this));
        }

        const roomFilter = document.getElementById('room-filter');
        if (roomFilter) {
            roomFilter.addEventListener('change', this.handleFilter.bind(this));
        }

        // Auto-save form data
        const formInputs = document.querySelectorAll('#registration-form input, #registration-form select, #registration-form textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', this.autoSaveForm.bind(this));
        });
    }

    // Google Sign-In callback
    handleGoogleSignIn(googleUser) {
        const profile = googleUser.getBasicProfile();
        const email = profile.getEmail();
        
        console.log('Google Sign-In attempt:', email);
        
        // Validate MMMUT email
        if (!this.validateMMMUTEmail(email)) {
            // Sign out the user
            gapi.auth2.getAuthInstance().signOut();
            this.showToast('error', 'Invalid Email Domain', 'Only @mmmut.ac.in email addresses are allowed. Please sign in with your university email.');
            return;
        }
        
        const rollNumber = this.extractRollNumber(email);
        const batch = this.calculateBatch(rollNumber);
        
        // Set current user
        this.currentUser = {
            email: email,
            name: profile.getName(),
            rollNumber: rollNumber,
            batch: batch,
            imageUrl: profile.getImageUrl(),
            googleId: profile.getId()
        };
        
        // Check admin status
        this.isAdmin = this.checkAdminStatus(email);
        
        this.updateAuthUI();
        this.showToast('success', 'Sign In Successful', `Welcome ${this.currentUser.name}!`);
        
        // Pre-fill form if on registration page
        this.prefillRegistrationForm();
        
        console.log('User signed in:', this.currentUser);
    }

    logout() {
        // Sign out from Google
        const authInstance = gapi.auth2.getAuthInstance();
        if (authInstance) {
            authInstance.signOut().then(() => {
                this.currentUser = null;
                this.isAdmin = false;
                this.updateAuthUI();
                this.showToast('success', 'Signed Out', 'You have been successfully signed out');
                this.showView('landing');
            });
        }
    }

    prefillRegistrationForm() {
        if (this.currentUser) {
            const emailField = document.getElementById('user-email-field');
            const rollNumberField = document.getElementById('roll-number-input');
            
            if (emailField) {
                emailField.value = this.currentUser.email;
            }
            
            if (rollNumberField) {
                rollNumberField.value = this.currentUser.rollNumber;
            }
        }
    }

    updateAuthUI() {
        const googleSigninButton = document.getElementById('google-signin-button');
        const userInfo = document.getElementById('user-info');
        const userAvatarImg = document.getElementById('user-avatar-img');
        const userInitials = document.getElementById('user-initials');
        const userName = document.getElementById('user-name');
        const userRollNumber = document.getElementById('user-roll-number');
        const adminBadge = document.getElementById('admin-badge');
        const profileLink = document.getElementById('profile-link');
        const adminLink = document.getElementById('admin-link');

        if (this.currentUser) {
            // Hide Google Sign-In button and show user info
            if (googleSigninButton) googleSigninButton.style.display = 'none';
            if (userInfo) userInfo.style.display = 'flex';
            
            // Set user avatar
            if (this.currentUser.imageUrl) {
                if (userAvatarImg) {
                    userAvatarImg.src = this.currentUser.imageUrl;
                    userAvatarImg.style.display = 'block';
                }
                if (userInitials) userInitials.style.display = 'none';
            } else {
                if (userInitials) {
                    userInitials.textContent = this.currentUser.name.charAt(0).toUpperCase();
                    userInitials.style.display = 'flex';
                }
                if (userAvatarImg) userAvatarImg.style.display = 'none';
            }
            
            // Set user info
            if (userName) userName.textContent = this.currentUser.name;
            if (userRollNumber) userRollNumber.textContent = this.currentUser.rollNumber;
            if (profileLink) profileLink.style.display = 'block';
            
            // Show admin features if user is admin
            if (this.isAdmin) {
                if (adminBadge) adminBadge.style.display = 'block';
                if (adminLink) adminLink.style.display = 'block';
            } else {
                if (adminBadge) adminBadge.style.display = 'none';
                if (adminLink) adminLink.style.display = 'none';
            }

            // Pre-fill form fields
            this.prefillRegistrationForm();
        } else {
            // Show Google Sign-In button and hide user info
            if (googleSigninButton) googleSigninButton.style.display = 'flex';
            if (userInfo) userInfo.style.display = 'none';
            if (profileLink) profileLink.style.display = 'none';
            if (adminLink) adminLink.style.display = 'none';
            if (adminBadge) adminBadge.style.display = 'none';
        }
    }

    // Toast Notification System
    showToast(type, title, message) {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
        `;

        toastContainer.appendChild(toast);

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toastContainer.removeChild(toast);
            }
        }, 4000);
    }

    // Duplicate Roll Number Checking
    checkDuplicateRollNumber() {
        const rollNumberInput = document.getElementById('roll-number-input');
        const duplicateWarning = document.getElementById('duplicate-warning');
        
        if (!rollNumberInput || !duplicateWarning) return;
        
        const rollNumber = rollNumberInput.value.trim();

        if (!rollNumber) {
            duplicateWarning.style.display = 'none';
            return;
        }

        // Check if roll number exists
        const exists = this.members.some(m => m.roll_number === rollNumber) ||
                      this.pendingSubmissions.some(m => m.roll_number === rollNumber);

        if (exists) {
            duplicateWarning.style.display = 'flex';
            rollNumberInput.style.borderColor = 'var(--color-error)';
        } else {
            duplicateWarning.style.display = 'none';
            rollNumberInput.style.borderColor = '';
        }
    }

    showView(viewName, data = null) {
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show target view
        const targetView = document.getElementById(`${viewName}-view`);
        if (targetView) {
            targetView.classList.add('active');
            this.currentView = viewName;
        }

        // Update breadcrumb
        this.updateBreadcrumb(viewName, data);

        // Handle specific view logic
        switch (viewName) {
            case 'hostel':
                this.renderHostelMembers(data);
                break;
            case 'registration':
                this.resetForm();
                break;
            case 'profile':
                this.renderUserProfile();
                break;
            case 'admin':
                if (this.isAdmin) {
                    this.renderAdminDashboard();
                } else {
                    this.showToast('error', 'Access Denied', 'You do not have admin privileges');
                    this.showView('landing');
                }
                break;
        }

        // Close mobile nav if open
        const navMenu = document.getElementById('nav-menu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    }

    updateBreadcrumb(viewName, data = null) {
        const breadcrumbText = document.getElementById('breadcrumb-text');
        if (!breadcrumbText) return;

        let text = '';
        switch (viewName) {
            case 'landing':
                text = 'Home';
                break;
            case 'hostel':
                text = `Home > ${this.getHostelDisplayName(data)} Hostel`;
                break;
            case 'registration':
                text = 'Home > Join Directory';
                break;
            case 'profile':
                text = 'Home > My Profile';
                break;
            case 'success':
                text = 'Home > Registration Complete';
                break;
            case 'admin':
                text = 'Home > Admin Dashboard';
                break;
            default:
                text = 'Home';
        }
        breadcrumbText.textContent = text;
    }

    getHostelDisplayName(hostel) {
        const hostelNames = {
            'Tagore': 'Tagore Bhavan',
            'VS': 'Vishwesaraya Bhavan',
            'Tilak': 'Tilak Bhavan',
            'NGH': 'New Girls Hostel'
        };
        return hostelNames[hostel] || hostel;
    }

    renderHostelCards() {
        const hostelGrid = document.getElementById('hostels-grid');
        if (!hostelGrid) return;

        const hostels = ['Tagore', 'VS', 'Tilak', 'NGH'];
        const hostelData = hostels.map(hostel => {
            const members = this.members.filter(m => m.hostel === hostel && m.is_approved);
            return {
                name: hostel,
                displayName: this.getHostelDisplayName(hostel),
                memberCount: members.length,
                className: hostel.toLowerCase()
            };
        });

        hostelGrid.innerHTML = hostelData.map(hostel => `
            <div class="hostel-card ${hostel.className}">
                <h3>${hostel.displayName}</h3>
                <p class="member-count">${hostel.memberCount} members</p>
                <button class="btn btn--primary" data-view="hostel" data-hostel="${hostel.name}">View Members</button>
            </div>
        `).join('');
    }

    renderHostelMembers(hostelName) {
        this.currentHostel = hostelName;
        const hostelNameEl = document.getElementById('hostel-name');
        const memberCountEl = document.getElementById('hostel-member-count');

        if (!hostelNameEl || !memberCountEl) return;

        let hostelMembers = this.members.filter(m => m.hostel === hostelName && m.is_approved);
        
        // Sort by room number and room code
        hostelMembers.sort((a, b) => {
            if (a.room_number !== b.room_number) {
                return a.room_number - b.room_number;
            }
            return a.room_code.localeCompare(b.room_code);
        });
        
        hostelNameEl.textContent = this.getHostelDisplayName(hostelName);
        memberCountEl.textContent = hostelMembers.length;

        this.renderMembers(hostelMembers);
    }

    renderMembers(members) {
        const membersGrid = document.getElementById('members-grid');
        const noResults = document.getElementById('no-results');
        
        if (!membersGrid || !noResults) return;

        if (members.length === 0) {
            membersGrid.style.display = 'none';
            noResults.style.display = 'block';
            return;
        }

        membersGrid.style.display = 'grid';
        noResults.style.display = 'none';

        membersGrid.innerHTML = members.map(member => `
            <div class="member-card ${this.isAdmin ? 'admin-controls' : ''}">
                ${this.isAdmin ? `
                    <div class="member-admin-actions">
                        <button class="btn btn--xs btn--danger" onclick="window.app.deleteMember('${member.id}')">Delete</button>
                    </div>
                ` : ''}
                <div class="member-header">
                    <h3 class="member-name">${member.name}</h3>
                    <span class="room-info">${member.room_code}${member.room_number}</span>
                </div>
                <div class="member-details">
                    ${member.branch ? `<div class="member-branch">${member.branch}</div>` : ''}
                    ${(this.isAdmin || member.show_roll_number) ? `<div class="member-roll">Roll: ${member.roll_number}</div>` : ''}
                    ${member.tagline && member.tagline !== 'na' && member.tagline !== 'Na' ? `<div class="member-tagline">"${member.tagline}"</div>` : ''}
                    <div class="member-contacts">
                        ${member.phone ? `<a href="tel:${member.phone}" class="contact-item">📞 ${member.phone}</a>` : ''}
                        ${member.email ? `<a href="mailto:${member.email}" class="contact-item">✉️ ${member.email}</a>` : ''}
                    </div>
                    <div class="member-social">
                        ${member.linkedin ? `<a href="${member.linkedin}" target="_blank" class="social-link" title="LinkedIn">in</a>` : ''}
                        ${member.instagram ? `<a href="https://instagram.com/${member.instagram.replace('@', '')}" target="_blank" class="social-link" title="Instagram">ig</a>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    handleSearch() {
        if (!this.currentHostel) return;
        
        const searchInput = document.getElementById('member-search');
        const branchFilter = document.getElementById('branch-filter');
        const roomFilter = document.getElementById('room-filter');
        
        if (!searchInput || !branchFilter || !roomFilter) return;
        
        const searchTerm = searchInput.value.toLowerCase();
        const branchFilterValue = branchFilter.value;
        const roomFilterValue = roomFilter.value;

        let filteredMembers = this.members.filter(m => 
            m.hostel === this.currentHostel && 
            m.is_approved &&
            m.name.toLowerCase().includes(searchTerm)
        );

        if (branchFilterValue) {
            filteredMembers = filteredMembers.filter(m => m.branch === branchFilterValue);
        }

        if (roomFilterValue) {
            filteredMembers = filteredMembers.filter(m => m.room_code === roomFilterValue);
        }

        // Sort filtered results
        filteredMembers.sort((a, b) => {
            if (a.room_number !== b.room_number) {
                return a.room_number - b.room_number;
            }
            return a.room_code.localeCompare(b.room_code);
        });

        this.renderMembers(filteredMembers);
    }

    handleFilter() {
        this.handleSearch(); // Reuse search logic for filtering
    }

    populateBranchFilter() {
        const branchFilter = document.getElementById('branch-filter');
        if (!branchFilter) return;

        const branches = [...new Set(this.members.map(m => m.branch).filter(Boolean))];
        branches.sort();

        branchFilter.innerHTML = '<option value="">All Branches</option>' + 
            branches.map(branch => `<option value="${branch}">${branch}</option>`).join('');
    }

    updateStats() {
        const totalMembersEl = document.getElementById('total-members');
        const totalBranchesEl = document.getElementById('total-branches');

        if (totalMembersEl) {
            totalMembersEl.textContent = this.members.filter(m => m.is_approved).length;
        }

        if (totalBranchesEl) {
            const branches = new Set(this.members.map(m => m.branch).filter(Boolean));
            totalBranchesEl.textContent = branches.size;
        }
    }

    // User Profile Management
    requestProfileEdit() {
        this.showConfirmModal(
            'Request Profile Edit',
            'This will send a request to the admin for approval. You will be able to edit your information once approved.',
            () => {
                const editRequest = {
                    id: Date.now(),
                    user_email: this.currentUser.email,
                    type: 'edit',
                    status: 'pending',
                    created_at: new Date().toISOString(),
                    current_data: this.getUserProfile(),
                    new_data: null
                };
                
                this.editRequests.push(editRequest);
                this.showToast('success', 'Request Submitted', 'Your edit request has been sent to the admin');
                this.renderUserProfile();
            }
        );
    }

    requestProfileDeletion() {
        this.showConfirmModal(
            'Request Profile Deletion',
            'Are you sure you want to request deletion of your profile? This action requires admin approval.',
            () => {
                const deleteRequest = {
                    id: Date.now(),
                    user_email: this.currentUser.email,
                    type: 'delete',
                    status: 'pending',
                    created_at: new Date().toISOString(),
                    member_data: this.getUserProfile()
                };
                
                this.deleteRequests.push(deleteRequest);
                this.showToast('success', 'Request Submitted', 'Your deletion request has been sent to the admin');
                this.renderUserProfile();
            }
        );
    }

    getUserProfile() {
        return this.members.find(m => m.submitted_by_email === this.currentUser.email);
    }

    renderUserProfile() {
        const profileCard = document.getElementById('user-profile-card');
        const pendingRequestsList = document.getElementById('pending-requests-list');

        if (!profileCard || !pendingRequestsList) return;

        const userProfile = this.getUserProfile();
        
        if (userProfile) {
            profileCard.innerHTML = `
                <div class="member-header">
                    <h3 class="member-name">${userProfile.name}</h3>
                    <span class="room-info">${userProfile.room_code}${userProfile.room_number}</span>
                </div>
                <div class="member-details">
                    <div class="member-branch">${userProfile.branch || 'Not specified'}</div>
                    <div class="member-roll">Roll: ${userProfile.roll_number}</div>
                    <div style="margin-top: var(--space-8);">
                        <strong>Hostel:</strong> ${this.getHostelDisplayName(userProfile.hostel)}
                    </div>
                    <div><strong>Email:</strong> ${userProfile.email || 'Not provided'}</div>
                    <div><strong>Phone:</strong> ${userProfile.phone || 'Not provided'}</div>
                    <div><strong>Roll Visibility:</strong> ${userProfile.show_roll_number ? 'Public' : 'Private'}</div>
                    <div><strong>Status:</strong> 
                        <span class="status status--success">Approved</span>
                    </div>
                </div>
            `;
        } else {
            profileCard.innerHTML = `
                <div class="no-results">
                    <p>No profile found. Please register to join the directory.</p>
                </div>
            `;
        }

        // Show pending requests
        const userRequests = [
            ...this.editRequests.filter(r => r.user_email === this.currentUser.email),
            ...this.deleteRequests.filter(r => r.user_email === this.currentUser.email)
        ];

        if (userRequests.length > 0) {
            pendingRequestsList.innerHTML = userRequests.map(request => `
                <div class="request-item">
                    <span class="request-type">${request.type.charAt(0).toUpperCase() + request.type.slice(1)} Request</span>
                    <span class="request-status pending">Pending</span>
                </div>
            `).join('');
        } else {
            pendingRequestsList.innerHTML = '<p class="no-results">No pending requests</p>';
        }
    }

    showConfirmModal(title, message, onConfirm) {
        const modal = document.getElementById('confirm-modal');
        if (!modal) return;
        
        const titleEl = document.getElementById('confirm-title');
        const messageEl = document.getElementById('confirm-message');
        const confirmBtn = document.getElementById('confirm-ok');
        const cancelBtn = document.getElementById('confirm-cancel');

        if (titleEl) titleEl.textContent = title;
        if (messageEl) messageEl.textContent = message;
        modal.classList.remove('hidden');

        const handleConfirm = () => {
            onConfirm();
            modal.classList.add('hidden');
            if (confirmBtn) confirmBtn.removeEventListener('click', handleConfirm);
            if (cancelBtn) cancelBtn.removeEventListener('click', handleCancel);
        };

        const handleCancel = () => {
            modal.classList.add('hidden');
            if (confirmBtn) confirmBtn.removeEventListener('click', handleConfirm);
            if (cancelBtn) cancelBtn.removeEventListener('click', handleCancel);
        };

        if (confirmBtn) confirmBtn.addEventListener('click', handleConfirm);
        if (cancelBtn) cancelBtn.addEventListener('click', handleCancel);
    }

    // Form handling methods
    resetForm() {
        this.currentStep = 1;
        this.formData = {};
        this.updateFormStep();
        const form = document.getElementById('registration-form');
        if (form) {
            form.reset();
        }
        
        // Pre-fill form if user is logged in
        this.prefillRegistrationForm();
    }

    nextStep() {
        if (this.validateCurrentStep()) {
            if (this.currentStep < this.totalSteps) {
                this.currentStep++;
                this.updateFormStep();
            }
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateFormStep();
        }
    }

    updateFormStep() {
        // Hide all steps
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });

        // Show current step
        const currentStepEl = document.getElementById(`step-${this.currentStep}`);
        if (currentStepEl) {
            currentStepEl.classList.add('active');
        }

        // Update progress bar
        const progress = (this.currentStep / this.totalSteps) * 100;
        const progressBar = document.getElementById('progress-bar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        // Update step indicator
        const currentStepIndicator = document.getElementById('current-step');
        const totalStepsIndicator = document.getElementById('total-steps');
        if (currentStepIndicator) {
            currentStepIndicator.textContent = this.currentStep;
        }
        if (totalStepsIndicator) {
            totalStepsIndicator.textContent = this.totalSteps;
        }

        // Update buttons
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-btn');

        if (prevBtn) {
            prevBtn.style.display = this.currentStep > 1 ? 'block' : 'none';
        }
        
        if (nextBtn) {
            nextBtn.style.display = this.currentStep < this.totalSteps ? 'block' : 'none';
        }
        
        if (submitBtn) {
            submitBtn.style.display = this.currentStep === this.totalSteps ? 'block' : 'none';
        }
    }

    validateCurrentStep() {
        const currentStepEl = document.getElementById(`step-${this.currentStep}`);
        if (!currentStepEl) return false;

        const requiredFields = currentStepEl.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = 'var(--color-error)';
                isValid = false;
            } else {
                field.style.borderColor = '';
            }
        });

        // Special validation for step 1 (duplicate check)
        if (this.currentStep === 1) {
            const duplicateWarning = document.getElementById('duplicate-warning');
            
            if (duplicateWarning && duplicateWarning.style.display !== 'none') {
                this.showToast('error', 'Duplicate Roll Number', 'This roll number already exists. Please contact admin if this is an error.');
                isValid = false;
            }
        }

        if (!isValid) {
            this.showToast('error', 'Validation Error', 'Please fill in all required fields correctly');
        }

        return isValid;
    }

    autoSaveForm() {
        const form = document.getElementById('registration-form');
        if (!form) return;
        
        const formData = new FormData(form);
        this.formData = Object.fromEntries(formData.entries());
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        if (!this.validateCurrentStep()) {
            return;
        }

        this.showLoading();
        
        const formData = new FormData(e.target);
        const rollNumber = formData.get('roll_number');
        
        // Final duplicate check
        const isDuplicate = this.members.some(m => m.roll_number === rollNumber) ||
                           this.pendingSubmissions.some(m => m.roll_number === rollNumber);
        
        if (isDuplicate) {
            this.hideLoading();
            
            // Log duplicate attempt
            this.duplicateAttempts.push({
                id: Date.now(),
                roll_number: rollNumber,
                email: this.currentUser.email,
                attempted_at: new Date().toISOString(),
                user_details: Object.fromEntries(formData.entries())
            });
            
            this.showToast('error', 'Duplicate Entry', 'This roll number already exists in the system. Please verify your roll number or contact admin if this is an error.');
            return;
        }

        const submissionData = {
            id: Date.now(),
            ...Object.fromEntries(formData.entries()),
            roll_number: rollNumber,
            batch: this.calculateBatch(rollNumber),
            show_roll_number: formData.has('show_roll_number'),
            is_approved: false,
            created_at: new Date().toISOString(),
            submitted_by_email: this.currentUser.email,
            status: 'pending'
        };

        // Add to pending submissions
        this.pendingSubmissions.push(submissionData);

        setTimeout(() => {
            this.hideLoading();
            this.showView('success');
        }, 1500);
    }

    showLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.add('show');
        }
    }

    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.classList.remove('show');
        }
    }

    // Admin Dashboard Methods
    renderAdminDashboard() {
        this.updateAdminStats();
        this.renderAdminMembers();
        this.renderPendingSubmissions();
        this.renderEditRequests();
        this.renderDeleteRequests();
        this.renderDuplicateAttempts();
        this.renderFeedback();
    }

    updateAdminStats() {
        const totalMembersEl = document.getElementById('admin-total-members');
        const pendingEl = document.getElementById('admin-pending');
        const approvedEl = document.getElementById('admin-approved');
        const duplicatesEl = document.getElementById('admin-duplicates');

        if (totalMembersEl) {
            totalMembersEl.textContent = this.members.length + this.pendingSubmissions.length;
        }
        if (pendingEl) {
            pendingEl.textContent = this.pendingSubmissions.length;
        }
        if (approvedEl) {
            approvedEl.textContent = this.members.filter(m => m.is_approved).length;
        }
        if (duplicatesEl) {
            duplicatesEl.textContent = this.duplicateAttempts.length;
        }
    }

    renderAdminMembers() {
        const membersList = document.getElementById('admin-members-list');
        if (!membersList) return;

        const allMembers = [...this.members].sort((a, b) => {
            if (a.room_number !== b.room_number) {
                return a.room_number - b.room_number;
            }
            return a.room_code.localeCompare(b.room_code);
        });
        
        membersList.innerHTML = `
            <div class="member-row header">
                <div>Name</div>
                <div>Hostel</div>
                <div>Room</div>
                <div>Branch</div>
                <div>Actions</div>
            </div>
            ${allMembers.map(member => `
                <div class="member-row">
                    <div>${member.name}<br><small>${member.roll_number}</small></div>
                    <div>${member.hostel}</div>
                    <div>${member.room_code}${member.room_number}</div>
                    <div>${member.branch || '-'}</div>
                    <div class="member-actions">
                        <button class="btn btn--xs btn--danger" onclick="window.app.deleteMember('${member.id}')">Delete</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    renderPendingSubmissions() {
        const pendingList = document.getElementById('admin-pending-list');
        if (!pendingList) return;

        if (this.pendingSubmissions.length === 0) {
            pendingList.innerHTML = '<div class="no-results"><p>No pending submissions.</p></div>';
            return;
        }

        pendingList.innerHTML = `
            <div class="member-row header">
                <div>Name</div>
                <div>Hostel</div>
                <div>Room</div>
                <div>Branch</div>
                <div>Actions</div>
            </div>
            ${this.pendingSubmissions.map(member => `
                <div class="member-row">
                    <div>${member.name}<br><small>${member.roll_number}</small></div>
                    <div>${member.hostel}</div>
                    <div>${member.room_code}${member.room_number}</div>
                    <div>${member.branch || '-'}</div>
                    <div class="member-actions">
                        <button class="btn btn--xs btn--success" onclick="window.app.approveMember(${member.id})">Approve</button>
                        <button class="btn btn--xs btn--danger" onclick="window.app.rejectMember(${member.id})">Reject</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    renderEditRequests() {
        const editRequestsList = document.getElementById('admin-edit-requests-list');
        if (!editRequestsList) return;

        if (this.editRequests.length === 0) {
            editRequestsList.innerHTML = '<div class="no-results"><p>No edit requests.</p></div>';
            return;
        }

        editRequestsList.innerHTML = `
            <div class="request-row header">
                <div>User Email</div>
                <div>Request Type</div>
                <div>Date</div>
                <div>Status</div>
                <div>Actions</div>
            </div>
            ${this.editRequests.map(request => `
                <div class="request-row">
                    <div>${request.user_email}</div>
                    <div>Profile Edit</div>
                    <div>${new Date(request.created_at).toLocaleDateString()}</div>
                    <div><span class="status status--warning">Pending</span></div>
                    <div class="member-actions">
                        <button class="btn btn--xs btn--success" onclick="window.app.approveEditRequest(${request.id})">Approve</button>
                        <button class="btn btn--xs btn--danger" onclick="window.app.rejectEditRequest(${request.id})">Reject</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    renderDeleteRequests() {
        const deleteRequestsList = document.getElementById('admin-delete-requests-list');
        if (!deleteRequestsList) return;

        if (this.deleteRequests.length === 0) {
            deleteRequestsList.innerHTML = '<div class="no-results"><p>No delete requests.</p></div>';
            return;
        }

        deleteRequestsList.innerHTML = `
            <div class="request-row header">
                <div>User Email</div>
                <div>Member Name</div>
                <div>Date</div>
                <div>Status</div>
                <div>Actions</div>
            </div>
            ${this.deleteRequests.map(request => `
                <div class="request-row">
                    <div>${request.user_email}</div>
                    <div>${request.member_data?.name || 'Unknown'}</div>
                    <div>${new Date(request.created_at).toLocaleDateString()}</div>
                    <div><span class="status status--warning">Pending</span></div>
                    <div class="member-actions">
                        <button class="btn btn--xs btn--success" onclick="window.app.approveDeleteRequest(${request.id})">Approve</button>
                        <button class="btn btn--xs btn--danger" onclick="window.app.rejectDeleteRequest(${request.id})">Reject</button>
                    </div>
                </div>
            `).join('')}
        `;
    }

    renderDuplicateAttempts() {
        const duplicatesList = document.getElementById('admin-duplicates-list');
        if (!duplicatesList) return;

        if (this.duplicateAttempts.length === 0) {
            duplicatesList.innerHTML = '<div class="no-results"><p>No duplicate attempts.</p></div>';
            return;
        }

        duplicatesList.innerHTML = this.duplicateAttempts.map(attempt => `
            <div class="duplicate-attempt">
                <div class="duplicate-header">
                    <span class="duplicate-roll">Roll: ${attempt.roll_number}</span>
                    <span class="duplicate-timestamp">${new Date(attempt.attempted_at).toLocaleString()}</span>
                </div>
                <div class="duplicate-details">
                    <strong>User:</strong> ${attempt.email}<br>
                    <strong>Name:</strong> ${attempt.user_details.name}<br>
                    <strong>Hostel:</strong> ${attempt.user_details.hostel}
                </div>
            </div>
        `).join('');
    }

    renderFeedback() {
        const feedbackList = document.getElementById('admin-feedback-list');
        if (!feedbackList) return;

        const feedbackData = [
            ...this.members.filter(m => m.developer_message && m.developer_message !== 'na' && m.developer_message !== 'Na' && m.developer_message !== ''),
            ...this.pendingSubmissions.filter(m => m.developer_message && m.developer_message !== '')
        ];

        if (feedbackData.length === 0) {
            feedbackList.innerHTML = '<div class="no-results"><p>No feedback available.</p></div>';
            return;
        }

        feedbackList.innerHTML = feedbackData.map(feedback => `
            <div class="feedback-item">
                <div class="feedback-header">
                    <div class="feedback-author">${feedback.name}</div>
                    <div class="feedback-rating">
                        ${feedback.rating ? '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating) : 'No rating'}
                    </div>
                </div>
                <div class="feedback-message">${feedback.developer_message}</div>
            </div>
        `).join('');
    }

    // Admin Actions
    approveMember(memberId) {
        const memberIndex = this.pendingSubmissions.findIndex(m => m.id === memberId);
        if (memberIndex !== -1) {
            const member = this.pendingSubmissions[memberIndex];
            member.is_approved = true;
            this.members.push(member);
            this.pendingSubmissions.splice(memberIndex, 1);
            
            this.sortMembers();
            this.renderAdminDashboard();
            this.updateStats();
            this.renderHostelCards();
            
            this.showToast('success', 'Member Approved', `${member.name} has been approved and added to the directory`);
        }
    }

    rejectMember(memberId) {
        const memberIndex = this.pendingSubmissions.findIndex(m => m.id === memberId);
        if (memberIndex !== -1) {
            const member = this.pendingSubmissions[memberIndex];
            this.pendingSubmissions.splice(memberIndex, 1);
            
            this.renderAdminDashboard();
            this.showToast('success', 'Member Rejected', `${member.name}'s submission has been rejected`);
        }
    }

    deleteMember(memberId) {
        this.showConfirmModal(
            'Delete Member',
            'Are you sure you want to delete this member from the directory?',
            () => {
                const memberIndex = this.members.findIndex(m => m.id == memberId);
                if (memberIndex !== -1) {
                    const member = this.members[memberIndex];
                    this.members.splice(memberIndex, 1);
                    
                    this.renderAdminDashboard();
                    this.updateStats();
                    this.renderHostelCards();
                    
                    if (this.currentHostel) {
                        this.renderHostelMembers(this.currentHostel);
                    }
                    
                    this.showToast('success', 'Member Deleted', `${member.name} has been removed from the directory`);
                }
            }
        );
    }

    approveEditRequest(requestId) {
        const requestIndex = this.editRequests.findIndex(r => r.id === requestId);
        if (requestIndex !== -1) {
            this.editRequests.splice(requestIndex, 1);
            this.renderAdminDashboard();
            this.showToast('success', 'Edit Request Approved', 'User can now edit their profile');
        }
    }

    rejectEditRequest(requestId) {
        const requestIndex = this.editRequests.findIndex(r => r.id === requestId);
        if (requestIndex !== -1) {
            this.editRequests.splice(requestIndex, 1);
            this.renderAdminDashboard();
            this.showToast('success', 'Edit Request Rejected', 'Edit request has been rejected');
        }
    }

    approveDeleteRequest(requestId) {
        const requestIndex = this.deleteRequests.findIndex(r => r.id === requestId);
        if (requestIndex !== -1) {
            const request = this.deleteRequests[requestIndex];
            
            // Find and delete the member
            const memberIndex = this.members.findIndex(m => m.submitted_by_email === request.user_email);
            if (memberIndex !== -1) {
                const member = this.members[memberIndex];
                this.members.splice(memberIndex, 1);
                this.showToast('success', 'Member Deleted', `${member.name} has been removed from the directory`);
            }
            
            this.deleteRequests.splice(requestIndex, 1);
            this.renderAdminDashboard();
            this.updateStats();
            this.renderHostelCards();
        }
    }

    rejectDeleteRequest(requestId) {
        const requestIndex = this.deleteRequests.findIndex(r => r.id === requestId);
        if (requestIndex !== -1) {
            this.deleteRequests.splice(requestIndex, 1);
            this.renderAdminDashboard();
            this.showToast('success', 'Delete Request Rejected', 'Delete request has been rejected');
        }
    }

    showAdminTab(tabName) {
        // Remove active class from all tabs and content
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.admin-tab-content').forEach(content => content.classList.remove('active'));

        // Add active class to clicked tab and corresponding content
        event.target.classList.add('active');
        const tabContent = document.getElementById(`admin-${tabName}`);
        if (tabContent) {
            tabContent.classList.add('active');
        }
    }

    exportData() {
        const allData = {
            members: this.members,
            pendingSubmissions: this.pendingSubmissions,
            editRequests: this.editRequests,
            deleteRequests: this.deleteRequests,
            duplicateAttempts: this.duplicateAttempts,
            exportedAt: new Date().toISOString()
        };

        const dataStr = JSON.stringify(allData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `hostel-directory-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        
        this.showToast('success', 'Data Exported', 'Directory data has been exported successfully');
    }
}

// Google Sign-In callback function (global scope for Google API)
function onSignIn(googleUser) {
    if (window.app) {
        window.app.handleGoogleSignIn(googleUser);
    }
}

// Global functions for HTML onclick handlers
window.showView = function(viewName, data = null) {
    if (window.app) window.app.showView(viewName, data);
};

window.nextStep = function() {
    if (window.app) window.app.nextStep();
};

window.previousStep = function() {
    if (window.app) window.app.previousStep();
};

window.showAdminTab = function(tabName) {
    if (window.app) window.app.showAdminTab(tabName);
};

window.exportData = function() {
    if (window.app) window.app.exportData();
};

// Initialize the application
let app;

// Handle page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    app = new HostelDirectoryApp();
    window.app = app; // Make it globally accessible
    app.init();
    
    // Show landing view by default
    app.showView('landing');
});