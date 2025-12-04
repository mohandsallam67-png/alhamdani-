// Al-Hamdani Agency - Scholarship Programs Data
const programsData = [
    {
        id: 1,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-01-15",
        originalFees: "14000RMB/year",
        scholarshipFees: "0RMB/year",
        singleRoom: "18000RMB/year",
        doubleRoom: "8400RMB/year",
        quadRoom: "3900RMB/year",
        applicationFee: "500RMB",
        university: "Hangzhou city",
        isActive: true,
        features: [
            "Type C",
            "First class: free tuition",
            "Second class: 50% tuition fee exemption",
            "Third class: 25% tuition fee exemption",
            "---",
            "---"
        ],
        year: "2026",
        financialInfo: [
            { label: "originalFees", value: "14000RMB/year" },
            { label: "scholarship Fees", value: "0RMB/year" },
            { label: "single Room", value: "18000RMB/year" },
            { label: "double Room", value: "8400RMB/year" },
            { label: "quad Room", value: "3900RMB/year" },
            { label: "Insurance fee", value: "800RMB" }
        ]
    },
    {
        id: 2,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-24",
        deadline: "2025-12-30",
        originalFees: "30000RMB/year",
        scholarshipFees: "7500RMB/year",
        singleRoom: "0RMB/year",
        doubleRoom: "3000RMB/year",
        quadRoom: "0RMB/year",
        applicationFee: "500RMB",
        university: "Shijiazhuang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "1 year",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "7500RMB/year" },
            // { label: "singleRoom", value: "18000RMB/year" },
            { label: "double Room", value: "3000RMB/year" },
            { label: "Triple Room", value: "2000RMB/year" },
            { label: "Insurance fee", value: "800RMB" }
        ]
    },
    {
        id: 3,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "16-25",
        deadline: "2025-12-30",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "1 year",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "14900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "5000RMB/year" },
            { label: "Quad room", value: "3750RMB/year" },
            { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "2000RMB/year" },
            { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 4,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "16-40",
        deadline: "2026-01-09",
        applicationFee: "500RMB",
        university: "Guangzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "One Semester",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "5000RMB/Semester" },
            { label: "Tuition fees after the scholarship", value: "3000RMB/Semester" },
            { label: "Quad room", value: "3000RMB/Semester" },
            // { label: "double Room", value: "7500RMB/year" },
            { label: "Triple Room", value: "3000RMB/Semester" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 5,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "16-30",
        deadline: "2026-06-20",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "1 year",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "12000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "12000RMB/year" },
            { label: "Quad room", value: "1500RMB/year" },
            // { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 6,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-45",
        deadline: "2025-12-31",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "1 year",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "11000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "6400RMB/year" },
            { label: "Quad room", value: "3600RMB/year" },
            // { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 7,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-45",
        deadline: "2025-12-31",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "One Semester",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "5800RMB/Semester" },
            { label: "Tuition fees after the scholarship", value: "3200RMB/Semester" },
            { label: "Quad room", value: "1800RMB/Semester" },
            // { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 8,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-45",
        deadline: "2026-01-15",
        applicationFee: "500RMB",
        university: "Changsha city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "1 year",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "15000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "7000RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            // { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 9,
        specialization: "Chinese Language",
        programName: "Chinese Language",
        degreeLevel: "Diploma",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-15",
        applicationFee: "500RMB",
        university: "Changsha city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "One Semester",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "7500RMB/Semester" },
            { label: "Tuition fees after the scholarship", value: "4000RMB/Semester" },
            { label: "Quad room", value: "2000RMB/Semester" },
            // { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 10,
        specialization: "Economics",
        programName: "Applied Economics",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "2.5 years",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 11,
        specialization: "Economics",
        programName: "Applied Economics",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2.5 years",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "10000RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 12,
        specialization: "Economics",
        programName: "Applied Economics",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 13,
        specialization: "Economics",
        programName: "International Economy and Trade",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-05-29",
        applicationFee: "1000RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Stipend: 2500 RMB/month.",
            "Free tuition fee, on-campus accommodation fee (Double room) and comprehensive medical insurance.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 14,
        specialization: "Economics",
        programName: "International Economy and Trade",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-05-29",
        applicationFee: "500RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type B",
            "4 years",
            "Free tuition fee.",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 15,
        specialization: "Economics",
        programName: "International Economy and Trade",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "16-25",
        deadline: "2025-12-31",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "19900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "7000RMB/year" },
            { label: "Quad room", value: "3750RMB/year" },
            { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 16,
        specialization: "Economics",
        programName: "Finance",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "16-25",
        deadline: "2025-12-31",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "19900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "7000RMB/year" },
            { label: "Quad room", value: "3750RMB/year" },
            { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 17,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "16-35",
        deadline: "2025-12-20",
        applicationFee: "500RMB",
        university: "Changchun city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "11000RMB/year" },
            // { label: "Quad room", value: "3750RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 18,
        specialization: "Management",
        programName: "Information Management and Information System",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "20000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "10000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 19,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "free accommodation fee",
            "Stipend 5000 RMB(One-time distribution)",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "26000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 20,
        specialization: "Management",
        programName: "Information Resources Management",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 21,
        specialization: "Management",
        programName: "Accounting",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 22,
        specialization: "Management",
        programName: "Law",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 23,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 24,
        specialization: "Management",
        programName: "Public Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 25,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: " Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 26,
        specialization: "Management",
        programName: "Business Administration(MBA)",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: " Zhenjiang city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "10000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 27,
        specialization: "Management",
        programName: "C-Logistics Engineering Management",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-10",
        applicationFee: "500RMB",
        university: "Ningbo city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee (Double room)",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "20000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4800RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 28,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "4 years",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "34000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 29,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing City",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "Scholarship: 20000 RMB/year(only for the first year)",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "34000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "14000RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 30,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "2.5 years",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 31,
        specialization: "Management",
        programName: "Corporate Management",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-31",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "2.5 years",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 32,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2.5 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "10000RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 33,
        specialization: "Management",
        programName: "Corporate Management",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2.5 years",
            "Scholarship: 20000 RMB/year(only for the first year)",
            "Scholarship will be based on your background, experiences,academics, and examination/interview results at the time of your admission offer.",
            "Scholarship is single-year awards. From Year 2 onward, all students may compete for scholarship (up to 20000 RMB) based on annual GPA and comprehensive review.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "30000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "10000RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 34,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Qinhuangdao city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Monthly living allowance of 1000 RMB, distributed every 12 months/year.",
            "Tuition fee after scholarship (0RMB)",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "24800RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "10600RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 35,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-05-30",
        applicationFee: "1000RMB",
        university: "Qinhuangdao city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Monthly living allowance of 2000 RMB, distributed every 12 months/year.",
            "Tuition fee after scholarship (0RMB)",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "28100RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "10600RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 36,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Qinhuangdao city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Monthly living allowance of 2000 RMB, distributed every 12 months/year.",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "28100RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "10600RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 37,
        specialization: "Management",
        programName: "Electronic Commerce and Law",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-05-29",
        applicationFee: "1000RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee (Double room)",
            "comprehensive medical insurance",
            "Stipend: 2500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 38,
        specialization: "Management",
        programName: "Electronic Commerce and Law",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-05-29",
        applicationFee: "500RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type B",
            "4 years",
            "Free tuition fee",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 39,
        specialization: "Management",
        programName: "C-Agriculture and Forestry Economics and Management",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39800RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 40,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2025-12-25",
        applicationFee: "500RMB",
        university: "Zhengzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "19900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "7000RMB/year" },
            { label: "Quad room", value: "3750RMB/year" },
            { label: "double Room", value: "7500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 41,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-02-10",
        applicationFee: "500RMB",
        university: "Fushun city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "16000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "8000RMB/year" },
            { label: "Single room", value: "6000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 42,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-10",
        applicationFee: "500RMB",
        university: "Fushun city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "2 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "11000RMB/year" },
            { label: "Single room", value: "6000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 43,
        specialization: "Management",
        programName: "S-Business Administration (IMBA)",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-20",
        applicationFee: "500RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type B",
            "2 years",
            "The scholarship is exempt from insurance premiums.",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "154000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "129000RMB/year" },
            // { label: "Single room", value: "6000RMB/year" },
            { label: "double Room", value: "60RMB/day" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 44,
        specialization: "Management",
        programName: "International Business",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-25",
        deadline: "2026-01-30",
        applicationFee: "500RMB",
        university: "Guangzhou city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            "The scholarship is exempt from insurance premiums.",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "18000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "8000RMB/year" },
            // { label: "Single room", value: "6000RMB/year" },
            { label: "double Room", value: "8000RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 45,
        specialization: "Management",
        programName: "C-Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2025-12-30",
        applicationFee: "1000RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "12000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 46,
        specialization: "Management",
        programName: "C-Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2025-12-30",
        applicationFee: "1000RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "12000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 47,
        specialization: "Management",
        programName: "C-Public Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2025-12-30",
        applicationFee: "1000RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "32000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "12000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 48,
        specialization: "Management",
        programName: "C- Business Administration",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2025-12-30",
        applicationFee: "1000RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "44000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "12000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 49,
        specialization: "Management",
        programName: "C-Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2025-12-30",
        applicationFee: "1000RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "44000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "12000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Triple Room", value: "3000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 50,
        specialization: "Management",
        programName: "Public Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-01",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month."
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 51,
        specialization: "Management",
        programName: "C-Public Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 52,
        specialization: "Management",
        programName: "C-Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 53,
        specialization: "Management",
        programName: "C-Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 54,
        specialization: "Management",
        programName: "C-MBA",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "49000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 55,
        specialization: "Management",
        programName: "C-Public Administration",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3500 RMB/month.",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "44400RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 56,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-01",
        applicationFee: "500RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "Comprehensive Insurance"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 57,
        specialization: "Management",
        programName: "Control Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-01",
        applicationFee: "500RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "Comprehensive Insurance"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "36000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 58,
        specialization: "Management",
        programName: "MBA",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-01",
        applicationFee: "500RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3000 RMB/month.",
            "Comprehensive Insurance"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "49000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 59,
        specialization: "Management",
        programName: "Public Administration",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-05-01",
        applicationFee: "500RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "Stipend: 3500 RMB/month.",
            "Comprehensive Insurance"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "44400RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "1200RMB/year" },
            { label: "double Room", value: "1350RMB/month" },
            { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 60,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3500 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "42000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "10800RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 61,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3500 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "42000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "10800RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 62,
        specialization: "Management",
        programName: "Business administration",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2.5 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3500 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "10800RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 63,
        specialization: "Management",
        programName: "Management Science and Engineering",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2.5 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3500 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "10800RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 64,
        specialization: "Management",
        programName: "Business Administration",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "18-23",
        deadline: "2026-05-20",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3500 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "25000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Triple room", value: "5400RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 65,
        specialization: "Management",
        programName: "S-Business Science",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-20",
        applicationFee: "500RMB",
        university: "Shanghai city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee ",
            "stipend 3000 RMB/month",
            "insurance fees"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "79000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Triple room", value: "5400RMB/year" },
            { label: "double Room", value: "60RMB/day" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 66,
        specialization: "Management",
        programName: "International Business and Trade",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "17-24",
        deadline: "2026-05-20",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "4 years",
            " all students may compete for scholarship (500 -10000 RMB) based on annual GPA and comprehensive review.",
            "--- ",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "7000RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 67,
        specialization: "Management",
        programName: "International Business and Trade",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "17-24",
        deadline: "2026-05-20",
        applicationFee: "500RMB",
        university: "Nanjing city",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "4 years",
            " all students may compete for scholarship (500 -10000 RMB) based on annual GPA and comprehensive review.",
            "--- ",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "12900RMB/year" },
            { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "7000RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 68,
        specialization: "Management",
        programName: "Business Administration(International Marketing)",
        degreeLevel: "Bachelor",
        acceptancePeriod: "Fall 2026",
        age: "16-30",
        deadline: "2025-12-15",
        applicationFee: "500RMB",
        university: "Beijing city",
        isActive: true,
        language: "english",
        features: [
            "Type C",
            "4 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39900RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "40RMB/day" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 69,
        specialization: "history",
        programName: "Foreign linguistics and Applied Linguistics",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an city",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2.5 years",
            "Free tuition fee",
            "free accommodation fee",
            "stipend 2000 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 70,
        specialization: "Pedagogy",
        programName: "Pedagogy",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-01-01",
        applicationFee: "500RMB",
        university: "Zhenjiang",
        isActive: true,
        language: "english",
        features: [
            "Type D",
            "3 years",
            "---",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "22000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            // { label: "Single room", value: "8000RMB/year" },
            { label: "double Room", value: "4500RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 71,
        specialization: "fine-arts",
        programName: "Design",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-05-30",
        applicationFee: "500RMB",
        university: "Qinhuangdao",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "free accommodation fee",
            "Monthly living allowance of 1000 RMB, distributed every 12 months/year",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "24800RMB/year" },
            { label: "Tuition fees after the scholarship", value: "2000RMB/year" },
            { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "10600RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 72,
        specialization: "fine-arts",
        programName: "Science of design",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-04-30",
        applicationFee: "500RMB",
        university: "Xi'an",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2.5 years",
            "Free tuition fee",
            "free accommodation fee",
            "stipend 2000 RMB/month*12 months",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "7200RMB/year" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 73,
        specialization: "fine-arts",
        programName: "S-Design (Art)",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-30",
        deadline: "2026-03-20",
        applicationFee: "500RMB",
        university: "Shanghai",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fees",
            "free accommodation fees",
            "stipend 3500 RMB/month",
            "insurance fees"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "68000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "60RMB/day" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 74,
        specialization: "fine-arts",
        programName: "S-Design（Professional Degree）",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-20",
        applicationFee: "500RMB",
        university: "Shanghai",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fees",
            "free accommodation fees",
            "stipend 700RMB/month",
            "insurance fees"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "75000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "21200RMB/year" },
            { label: "double Room", value: "60RMB/day" },
            // { label: "Quad room", value: "900RMB/month" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 75,
        specialization: "Agriculture",
        programName: "C- Clinical Veterinary Medicine",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "500RMB",
        university: "Yangzhou",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "20000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 76,
        specialization: "Agriculture",
        programName: "C-Preventive Veterinary Medicine",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "500RMB",
        university: "Yangzhou",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "20000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 77,
        specialization: "Agriculture",
        programName: "C-Basic Veterinary Medicine",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-02-15",
        applicationFee: "500RMB",
        university: "Yangzhou",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "20000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 78,
        specialization: "Agriculture",
        programName: "C- Clinical Veterinary Medicine",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Yangzhou",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "26000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 79,
        specialization: "Agriculture",
        programName: "C- Basic Veterinary Medicine",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-02-15",
        applicationFee: "1000RMB",
        university: "Yangzhou",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "26000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Quad room", value: "3000RMB/year" },
            { label: "double Room", value: "6000RMB/year" },
            { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 80,
        specialization: "Agriculture",
        programName: "C-Forestry",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 81,
        specialization: "Agriculture",
        programName: "C-Nature Reserve Science",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 82,
        specialization: "Agriculture",
        programName: "C-Wildlife Protection and Utilization",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 83,
        specialization: "Agriculture",
        programName: "C-Soil & Water Conservation and Desertification Combating",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 84,
        specialization: "Agriculture",
        programName: "C-Grassland Science",
        degreeLevel: "phD",
        acceptancePeriod: "Fall 2026",
        age: "18-40",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "4 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3500 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "39000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 85,
        specialization: "Agriculture",
        programName: "C-Forestry-School of Forestry (Professional Degree)",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 86,
        specialization: "Agriculture",
        programName: "C-Nature Reserve Science",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 87,
        specialization: "Agriculture",
        programName: "C-Wildlife Protection and Utilization",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 88,
        specialization: "Agriculture",
        programName: "C-Forestry-School of Soil and Water Conservation (Professional Degree)",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 89,
        specialization: "Agriculture",
        programName: "C-Grassland Science",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 90,
        specialization: "Agriculture",
        programName: "C-Soil & Water Conservation and Desertification Combating",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 91,
        specialization: "Agriculture",
        programName: "C-Forestry Economics and Management(Forestry Economy and Policy)",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-03-03",
        applicationFee: "1000RMB",
        university: "Beijing",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "2 years",
            "Free tuition fee",
            "on-campus accommodation fee",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "33000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "50RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 92,
        specialization: "Agriculture",
        programName: "International Law",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-29",
        applicationFee: "1000RMB",
        university: "Shanghai",
        isActive: true,
        language: "english",
        features: [
            "Type B",
            "3 years",
            "Free tuition fee",
            "---",
            "---",
            "---"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "50000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 93,
        specialization: "Agriculture",
        programName: "C-International Law",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2025-12-31",
        applicationFee: "1000RMB",
        university: "Shanghai",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee (Double room)",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "50000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },
    {
        id: 94,
        specialization: "Agriculture",
        programName: "S-International Law",
        degreeLevel: "Master",
        acceptancePeriod: "Fall 2026",
        age: "18-35",
        deadline: "2026-05-29",
        applicationFee: "1000RMB",
        university: "Shanghai",
        isActive: true,
        language: "english",
        features: [
            "Type A",
            "3 years",
            "Free tuition fee",
            "on-campus accommodation fee (Double room)",
            "comprehensive medical insurance",
            "Stipend: 3000 RMB/month"
        ],
        year: "2026",
        // البيانات المالية الجديدة - مصفوفة من العناصر
        financialInfo: [
            { label: "originalFees", value: "50000RMB/year" },
            { label: "Tuition fees after the scholarship", value: "0RMB/year" },
            // { label: "Single room", value: "100RMB/day" },
            { label: "double Room", value: "30RMB/day" },
            // { label: "Triple room", value: "4000RMB/year" },
            // { label: "Insurance fee", value: "1000RMB" }
        ]
    },

];

// Universities Data
const universitiesData = [
    {
        id: 1,
        name: "Zhejiang University",
        location: "Hangzhou, Zhejiang",
        founded: 1897,
        students: "45,000+",
        rating: 4.8,
        city: "hangzhou",
        studentSize: "large",
        foundedCategory: "old",
        brief: "Zhejiang University is a prestigious public research university in Hangzhou, Zhejiang, China. It is a member of the C9 League, Double First Class University Plan, and Project 985.",
        fullDescription: "Zhejiang University is one of China's oldest and most prestigious institutions of higher education. With a history dating back to 1897, it has grown into a comprehensive research university with strengths in engineering, medicine, agriculture, and science. The university boasts 7 campuses covering an area of over 5.5 million square meters. It's consistently ranked among the top 3 universities in China and top 100 globally.",
        website: "https://www.zju.edu.cn",
        color: "#0056b3",
        logoIcon: "fas fa-gem",
        images: [
            "https://img0.baidu.com/it/u=3297451489,4059145240&fm=253&app=138&f=JPEG?w=800&h=1566",
            "https://img2.baidu.com/it/u=1341345093,3109099376&fm=253&fmt=auto&app=120&f=JPEG?w=1404&h=800",
            "https://img2.baidu.com/it/u=185020578,2835771497&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=638",
            "https://img1.baidu.com/it/u=3418759884,508802851&fm=253&fmt=auto&app=138&f=JPEG?w=750&h=500"
        ]
    },
    {
        id: 2,
        name: "Peking University",
        location: "Beijing",
        founded: 1898,
        students: "40,000+",
        rating: 4.9,
        city: "beijing",
        studentSize: "large",
        foundedCategory: "old",
        brief: "Peking University is a major research university in Beijing, and a member of the C9 League. It is consistently ranked as one of the top academic institutions in China.",
        fullDescription: "Peking University, founded in 1898, is the first modern national university in China. It has played a crucial role in China's modernization and has been at the forefront of intellectual and cultural movements. The campus is renowned for its beautiful traditional Chinese architecture and gardens. PKU has produced many notable alumni, including Nobel laureates and political leaders.",
        website: "https://www.pku.edu.cn",
        color: "#990000",
        logoIcon: "fas fa-landmark",
        images: [
            "https://img2.baidu.com/it/u=3054421753,767384106&fm=253&fmt=auto&app=138&f=JPEG?w=1067&h=800",
            "https://img2.baidu.com/it/u=109280208,393405901&fm=253&fmt=auto&app=138&f=PNG?w=889&h=500",
            "https://img0.baidu.com/it/u=2745650396,611335549&fm=253&app=138&f=JPEG?w=795&h=500",
            "https://img2.baidu.com/it/u=1979177499,1789681310&fm=253&app=138&f=JPEG?w=1241&h=634"
        ]
    },
    {
        id: 3,
        name: "China University of Hongkong",
        location: "Hong Kong",
        founded: 1963,
        students: "20,000+",
        rating: 4.7,
        city: "hongkong",
        studentSize: "medium",
        foundedCategory: "modern",
        brief: "The Chinese University of Hong Kong is a public research university in Shatin, Hong Kong. It is Hong Kong's second oldest university and was founded as a federation of three existing colleges.",
        fullDescription: "CUHK is a forward-looking comprehensive research university with a global vision and a mission to combine tradition with modernity, and to bring together China and the West. The university is the only one in Hong Kong that offers college experience. With a campus area of 137.3 hectares, it is the largest in Hong Kong. CUHK is consistently ranked among the top universities in Asia.",
        website: "https://www.cuhk.edu.hk",
        color: "#8B0000",
        logoIcon: "fas fa-university",
        images: [
            "https://img2.baidu.com/it/u=640231331,134813744&fm=253&app=138&f=JPEG?w=500&h=667",
            "https://img0.baidu.com/it/u=3624015492,3663866525&fm=253&app=138&f=JPEG?w=500&h=653",
            "https://img1.baidu.com/it/u=2278835878,2396403761&fm=253&app=138&f=JPEG?w=1067&h=800",
            "https://bkimg.cdn.bcebos.com/pic/11385343fbf2b2116167d669c68065380cd78e48"
        ]
    },
    {
        id: 4,
        name: "Wuhan University",
        location: "Wuhan, Hubei",
        founded: 1893,
        students: "50,000+",
        rating: 4.6,
        city: "wuhan",
        studentSize: "large",
        foundedCategory: "old",
        brief: "Wuhan University is a national research university located in Wuhan, Hubei. It is one of the most prestigious and selective universities in China, and was selected by the Double First Class University Plan.",
        fullDescription: "Wuhan University is known for its beautiful campus, particularly its cherry blossom trees that attract thousands of visitors each spring. The university is a comprehensive and key national university directly under the administration of the Ministry of Education. It is also one of the 'Project 985' and 'Project 211' universities. WHU has strong programs in law, economics, management, and engineering.",
        website: "https://www.whu.edu.cn",
        color: "#006400",
        logoIcon: "fas fa-tree",
        images: [
            "https://img2.baidu.com/it/u=3838266136,393337019&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=1064",
            "https://img1.baidu.com/it/u=2064057366,4039637427&fm=253&app=138&f=JPEG?w=800&h=800",
            "https://img2.baidu.com/it/u=1962994979,1898252626&fm=253&fmt=auto&app=138&f=JPEG?w=800&h=1067",
            "https://img2.baidu.com/it/u=3671171193,543684888&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=750"
        ]
    },
    {
        id: 5,
        name: "Beijing Normal University",
        location: "Beijing",
        founded: 1902,
        students: "24,000+",
        rating: 4.5,
        city: "beijing",
        studentSize: "medium",
        foundedCategory: "classic",
        brief: "Beijing Normal University is a public research university located in Beijing, with a strong emphasis on humanities and sciences. It is one of the oldest and most prestigious universities in China.",
        fullDescription: "BNU is recognized as one of the nation's key universities and is known for teacher education, basic sciences, and humanities. The university has made significant contributions to the development of education in China. It has over 20 schools and colleges, offering programs in education, psychology, Chinese language and literature, history, and many other disciplines. BNU is also a member of the Project 985 and Double First Class University Plan.",
        website: "https://www.bnu.edu.cn",
        color: "#4B0082",
        logoIcon: "fas fa-chalkboard-teacher",
        images: [
            "https://img0.baidu.com/it/u=525515761,637008742&fm=253&fmt=auto&app=138&f=JPEG?w=751&h=500",
            "https://img1.baidu.com/it/u=873585221,2751465225&fm=253&app=138&f=JPEG?w=789&h=500",
            "https://img1.baidu.com/it/u=584678132,4225368042&fm=253&fmt=auto&app=120&f=JPEG?w=1152&h=800",
            "https://img2.baidu.com/it/u=2056546567,973994645&fm=253&fmt=auto&app=138&f=JPEG?w=576&h=384"
        ]
    },
    {
        id: 6,
        name: "Hangzhou Normal University",
        location: "Hangzhou, Zhejiang",
        founded: 1908,
        students: "22,000+",
        rating: 4.2,
        city: "hangzhou",
        studentSize: "medium",
        foundedCategory: "classic",
        brief: "Hangzhou Normal University is a comprehensive university in Hangzhou, Zhejiang province, known for its teacher education programs and beautiful campus environment.",
        fullDescription: "HNU has evolved from a teacher training college to a comprehensive university offering a wide range of disciplines. The university has two main campuses and focuses on teacher education, arts, sciences, and engineering. It has established partnerships with over 80 universities worldwide and is known for its international exchange programs. The university is particularly strong in education, Chinese language and literature, and fine arts.",
        website: "https://www.hznu.edu.cn",
        color: "#228B22",
        logoIcon: "fas fa-book-open",
        images: [
            "https://img0.baidu.com/it/u=4016916526,3354007709&fm=253&fmt=auto&app=138&f=JPEG?w=643&h=429",
            "https://img1.baidu.com/it/u=4107494471,1911791871&fm=253&fmt=auto&app=120&f=JPEG?w=760&h=475",
            "https://bkimg.cdn.bcebos.com/pic/6f061d950a7b02081451b91262d9f2d3562cc8ad",
            "https://img0.baidu.com/it/u=2981880756,1875889317&fm=253&fmt=auto&app=138&f=JPEG?w=750&h=500"
        ]
    },
    {
        id: 7,
        name: "Zhejiang University of Science and Technology",
        location: "Hangzhou, Zhejiang",
        founded: 1980,
        students: "18,000+",
        rating: 4.1,
        city: "hangzhou",
        studentSize: "small",
        foundedCategory: "modern",
        brief: "Zhejiang University of Science and Technology is a public university in Hangzhou, specializing in engineering, technology, and applied sciences with strong German collaborations.",
        fullDescription: "ZUST was established with German support and maintains close ties with German universities. The university emphasizes practical education and applied research, with a focus on engineering, technology, and management. It offers dual-degree programs with German partner institutions and has a strong reputation for its mechanical engineering, computer science, and business programs. The university is known for its international atmosphere and industry connections.",
        website: "https://www.zust.edu.cn",
        color: "#8B4513",
        logoIcon: "fas fa-cogs",
        images: [
            "https://img2.baidu.com/it/u=4257244357,2421897688&fm=253&fmt=auto&app=138&f=JPEG?w=569&h=427",
            "https://bkimg.cdn.bcebos.com/pic/c995d143ad4bd1136f0048285dafa40f4afb05de",
            "https://img0.baidu.com/it/u=4114084437,70071687&fm=253&fmt=auto&app=138&f=JPEG?w=1073&h=500",
            "https://img0.baidu.com/it/u=3429054880,3588249931&fm=253&fmt=auto&app=138&f=JPEG?w=1073&h=500"
        ]
    },
    {
        id: 8,
        name: "Wuhan University of Technology",
        location: "Wuhan, Hubei",
        founded: 1948,
        students: "55,000+",
        rating: 4.3,
        city: "wuhan",
        studentSize: "large",
        foundedCategory: "classic",
        brief: "Wuhan University of Technology is a national key university under the Ministry of Education, known for its materials science, transportation, and automotive engineering programs.",
        fullDescription: "WUT is one of the largest universities in China and a leading institution in materials science and engineering. The university has three campuses and offers a wide range of programs in engineering, science, management, economics, law, and arts. It is particularly strong in materials science, transportation engineering, and automotive engineering. WUT has extensive industry partnerships and is involved in many national research projects.",
        website: "https://www.whut.edu.cn",
        color: "#800080",
        logoIcon: "fas fa-car",
        images: [
            "https://img2.baidu.com/it/u=363865068,2360713368&fm=253&fmt=auto&app=120&f=JPEG?w=760&h=475",
            "https://img2.baidu.com/it/u=225348075,2447511655&fm=253&fmt=auto&app=138&f=JPEG?w=750&h=500",
            "https://bkimg.cdn.bcebos.com/pic/203fb80e7bec54e7ea248dc4bb389b504ec26a24",
            "https://img1.baidu.com/it/u=391043724,392427986&fm=253&fmt=auto&app=138&f=JPEG?w=1168&h=500"
        ]
    },
    {
        id: 9,
        name: "Nanjing University",
        location: "Nanjing, Jiangsu",
        founded: 1902,
        students: "35,000+",
        rating: 4.7,
        city: "nanjing",
        studentSize: "large",
        foundedCategory: "classic",
        brief: "Nanjing University is one of China's most prestigious and selective universities, and a member of the elite C9 League of Chinese universities.",
        fullDescription: "Nanjing University is a comprehensive research university with a long history and strong traditions. It is known for its excellence in humanities, natural sciences, and engineering. The university has produced many distinguished alumni, including Nobel laureates and prominent scientists. NJU is consistently ranked among the top 5 universities in China and is particularly strong in physics, chemistry, astronomy, and Chinese literature.",
        website: "https://www.nju.edu.cn",
        color: "#8B0000",
        logoIcon: "fas fa-star",
        images: [
            "https://img2.baidu.com/it/u=2057907605,1945851649&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500",
            "https://img2.baidu.com/it/u=1241427161,601940232&fm=253&fmt=auto&app=138&f=JPEG?w=889&h=500",
            "https://img0.baidu.com/it/u=3567478330,777463594&fm=253&fmt=auto&app=138&f=JPEG?w=651&h=500",
            "https://img1.baidu.com/it/u=1055627842,1773380361&fm=253&app=138&f=JPEG?w=750&h=500"
        ]
    }
];

// مسار ملفات المستندات
const DOCUMENTS_PATH = "https://example.com/documents/";

// Global variables
let currentPage = 1;
const programsPerPage = 8;
let filteredPrograms = [];
let filteredUniversities = [...universitiesData];
let activeFilters = {
    // Programs filters
    specialization: 'all',
    degree: 'all',
    year: 'all',
    language: 'all',

    // Universities filters
    city: 'all',
    rating: 'all',
    students: 'all',
    founded: 'all'
};

let searchTerm = '';
let currentView = 'programs';

// Gallery variables
let currentGalleryUniversity = null;
let currentGalleryIndex = 0;

// DOM Elements
const programsContainer = document.getElementById('programsContainer');
const universitiesContainer = document.getElementById('universitiesContainer');
const paginationInfo = document.getElementById('paginationInfo');
const resultsCount = document.getElementById('resultsCount');
const universitiesCount = document.getElementById('universitiesCount');
const programDetailsModal = document.getElementById('programDetailsModal');
const universityGalleryModal = document.getElementById('universityGalleryModal');
const fullscreenGallery = document.getElementById('fullscreenGallery');
const modalApplyBtn = document.getElementById('modalApplyBtn');
const clearFiltersBtn = document.getElementById('clearFilters');
const mainSearchInput = document.getElementById('mainSearchInput');
const firstPageBtn = document.getElementById('firstPage');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const lastPageBtn = document.getElementById('lastPage');
const feesGrid = document.getElementById('feesGrid');
const viewTypeSelect = document.getElementById('viewType');
const programsView = document.getElementById('programsView');
const universitiesView = document.getElementById('universitiesView');
const filterTitle = document.getElementById('filterTitle');
const programsFilters = document.getElementById('programsFilters');
const universitiesFilters = document.getElementById('universitiesFilters');

// Gallery DOM Elements
const galleryModalTitle = document.getElementById('galleryModalTitle');
const galleryModalSubtitle = document.getElementById('galleryModalSubtitle');
const currentGalleryImage = document.getElementById('currentGalleryImage');
const galleryThumbnails = document.getElementById('galleryThumbnails');
const galleryCounter = document.getElementById('galleryCounter');
const prevGalleryBtn = document.getElementById('prevGallery');
const nextGalleryBtn = document.getElementById('nextGallery');
const galleryFullscreenBtn = document.getElementById('galleryFullscreenBtn');
const downloadCurrentImageBtn = document.getElementById('downloadCurrentImage');

// Fullscreen Gallery DOM Elements
const fullscreenImage = document.getElementById('fullscreenImage');
const fullscreenCounter = document.getElementById('fullscreenCounter');
const fullscreenCloseBtn = document.getElementById('fullscreenCloseBtn');
const fullscreenDownloadBtn = document.getElementById('fullscreenDownloadBtn');
const prevFullscreenBtn = document.getElementById('prevFullscreen');
const nextFullscreenBtn = document.getElementById('nextFullscreen');

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeFilterDropdowns();
    initializeSearch();
    initializeViewSwitcher();
    setupPagination();
    shuffleAndSortPrograms();
    applyFilters();
    renderUniversities();
    setupEventListeners();
    setupGalleryEventListeners();
    updateResultsCount();
});

// Initialize view switcher
function initializeViewSwitcher() {
    viewTypeSelect.addEventListener('change', function () {
        const selectedView = this.value;
        currentView = selectedView;

        if (selectedView === 'programs') {
            programsView.classList.add('active');
            universitiesView.classList.remove('active');
            programsFilters.style.display = 'block';
            universitiesFilters.style.display = 'none';
            filterTitle.textContent = 'Program Filters';
        } else if (selectedView === 'universities') {
            universitiesView.classList.add('active');
            programsView.classList.remove('active');
            programsFilters.style.display = 'none';
            universitiesFilters.style.display = 'block';
            filterTitle.textContent = 'University Filters';
        }
    });
}

// Initialize search functionality
function initializeSearch() {
    mainSearchInput.addEventListener('input', function (e) {
        searchTerm = e.target.value.toLowerCase().trim();

        if (currentView === 'programs') {
            currentPage = 1;
            applyFilters();
            updatePagination();
        } else {
            filterUniversities();
        }
    });
}

// Initialize filter dropdowns with improved UX
function initializeFilterDropdowns() {
    const dropdowns = document.querySelectorAll('.filter-dropdown');

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector('.filter-dropdown-btn');
        const buttonsContainer = dropdown.querySelector('.dropdown-buttons');

        // Toggle dropdown on button click
        button.addEventListener('click', function (e) {
            e.stopPropagation();

            // Check if this dropdown is already open
            const isOpen = buttonsContainer.classList.contains('show');

            // Close all dropdowns first
            closeAllDropdowns();

            // If it wasn't open, open it
            if (!isOpen) {
                buttonsContainer.classList.add('show');
                button.classList.add('active');
                dropdown.classList.add('active');
            }
        });

        // Handle button selection inside dropdown
        const filterButtons = buttonsContainer.querySelectorAll('.filter-button');
        filterButtons.forEach(filterButton => {
            filterButton.addEventListener('click', function () {
                const containerId = buttonsContainer.id;
                let type = '';
                let value = '';
                let text = this.querySelector('span') ? this.querySelector('span').textContent : this.textContent;

                if (containerId.includes('specialization')) {
                    type = 'specialization';
                    value = this.getAttribute('data-specialization');
                } else if (containerId.includes('degree')) {
                    type = 'degree';
                    value = this.getAttribute('data-degree');
                } else if (containerId.includes('year')) {
                    type = 'year';
                    value = this.getAttribute('data-year');
                } else if (containerId.includes('language')) {
                    type = 'language';
                    value = this.getAttribute('data-language');
                } else if (containerId.includes('city')) {
                    type = 'city';
                    value = this.getAttribute('data-city');
                } else if (containerId.includes('rating')) {
                    type = 'rating';
                    value = this.getAttribute('data-rating');
                } else if (containerId.includes('students')) {
                    type = 'students';
                    value = this.getAttribute('data-students');
                } else if (containerId.includes('founded')) {
                    type = 'founded';
                    value = this.getAttribute('data-founded');
                }

                // Update dropdown button text and icon
                const btnContent = button.querySelector('.dropdown-btn-content');
                const icon = this.querySelector('i').cloneNode(true);
                const span = document.createElement('span');
                span.textContent = text;

                btnContent.innerHTML = '';
                btnContent.appendChild(icon);
                btnContent.appendChild(span);

                button.classList.add('active');

                // Remove active class from all buttons in this container
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');

                // Update filter based on current view
                if (currentView === 'programs') {
                    if (type === 'specialization') {
                        activeFilters.specialization = value;
                    } else if (type === 'degree') {
                        activeFilters.degree = value;
                    } else if (type === 'year') {
                        activeFilters.year = value;
                    } else if (type === 'language') {
                        activeFilters.language = value;
                    }

                    currentPage = 1;
                    applyFilters();
                    updatePagination();
                } else {
                    if (type === 'city') {
                        activeFilters.city = value;
                    } else if (type === 'rating') {
                        activeFilters.rating = value;
                    } else if (type === 'students') {
                        activeFilters.students = value;
                    } else if (type === 'founded') {
                        activeFilters.founded = value;
                    }

                    filterUniversities();
                }

                // Close dropdown
                closeAllDropdowns();
            });
        });
    });

    // Clear filters button
    clearFiltersBtn.addEventListener('click', function () {
        // Reset filters based on current view
        if (currentView === 'programs') {
            activeFilters.specialization = 'all';
            activeFilters.degree = 'all';
            activeFilters.year = 'all';
            activeFilters.language = 'all';

            // Reset programs dropdown buttons
            const programDefaults = [
                { id: 'specializationDropdown', text: 'All Specializations', icon: 'fas fa-layer-group' },
                { id: 'degreeDropdown', text: 'All Degrees', icon: 'fas fa-graduation-cap' },
                { id: 'yearDropdown', text: 'All Years', icon: 'fas fa-calendar-alt' },
                { id: 'languageDropdown', text: 'All Languages', icon: 'fas fa-language' }
            ];

            programDefaults.forEach(def => {
                const button = document.querySelector(`#${def.id} .filter-dropdown-btn`);
                button.querySelector('.dropdown-btn-content').innerHTML = `
                    <i class="${def.icon}"></i>
                    <span>${def.text}</span>
                `;
                button.classList.remove('active');
            });

            // Reset programs filter buttons
            document.querySelectorAll('#programsFilters .filter-button').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-specialization') === 'all' ||
                    btn.getAttribute('data-degree') === 'all' ||
                    btn.getAttribute('data-year') === 'all' ||
                    btn.getAttribute('data-language') === 'all') {
                    btn.classList.add('active');
                }
            });

            currentPage = 1;
            applyFilters();
            updatePagination();
        } else {
            activeFilters.city = 'all';
            activeFilters.rating = 'all';
            activeFilters.students = 'all';
            activeFilters.founded = 'all';

            // Reset universities dropdown buttons
            const universityDefaults = [
                { id: 'cityDropdown', text: 'All Cities', icon: 'fas fa-city' },
                { id: 'ratingDropdown', text: 'All Ratings', icon: 'fas fa-star' },
                { id: 'studentsDropdown', text: 'All Sizes', icon: 'fas fa-users' },
                { id: 'foundedDropdown', text: 'All Years', icon: 'fas fa-calendar' }
            ];

            universityDefaults.forEach(def => {
                const button = document.querySelector(`#${def.id} .filter-dropdown-btn`);
                button.querySelector('.dropdown-btn-content').innerHTML = `
                    <i class="${def.icon}"></i>
                    <span>${def.text}</span>
                `;
                button.classList.remove('active');
            });

            // Reset universities filter buttons
            document.querySelectorAll('#universitiesFilters .filter-button').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-city') === 'all' ||
                    btn.getAttribute('data-rating') === 'all' ||
                    btn.getAttribute('data-students') === 'all' ||
                    btn.getAttribute('data-founded') === 'all') {
                    btn.classList.add('active');
                }
            });

            filterUniversities();
        }

        searchTerm = '';
        mainSearchInput.value = '';

        // Close all dropdowns
        closeAllDropdowns();
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', closeAllDropdowns);
}

// Setup gallery event listeners
function setupGalleryEventListeners() {
    // Gallery navigation
    prevGalleryBtn.addEventListener('click', () => navigateGallery(-1));
    nextGalleryBtn.addEventListener('click', () => navigateGallery(1));

    // Fullscreen gallery navigation
    prevFullscreenBtn.addEventListener('click', () => navigateFullscreenGallery(-1));
    nextFullscreenBtn.addEventListener('click', () => navigateFullscreenGallery(1));

    // Fullscreen toggle
    galleryFullscreenBtn.addEventListener('click', openFullscreenGallery);
    fullscreenCloseBtn.addEventListener('click', closeFullscreenGallery);

    // Download buttons
    downloadCurrentImageBtn.addEventListener('click', downloadCurrentImage);
    fullscreenDownloadBtn.addEventListener('click', downloadCurrentImage);

    // Close gallery buttons
    const galleryCloseButtons = document.querySelectorAll('.gallery-modal-close, .gallery-modal-close-btn');
    galleryCloseButtons.forEach(button => {
        button.addEventListener('click', () => {
            universityGalleryModal.classList.remove('active');
        });
    });

    // Close gallery modal on overlay click
    universityGalleryModal.addEventListener('click', function (e) {
        if (e.target === universityGalleryModal) {
            universityGalleryModal.classList.remove('active');
        }
    });

    // Close fullscreen gallery on ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && fullscreenGallery.classList.contains('active')) {
            closeFullscreenGallery();
        }
    });
}

// Close all dropdowns
function closeAllDropdowns() {
    document.querySelectorAll('.dropdown-buttons').forEach(container => {
        container.classList.remove('show');
    });
    document.querySelectorAll('.filter-dropdown-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.filter-dropdown').forEach(dropdown => {
        dropdown.classList.remove('active');
    });
}

// Setup pagination
function setupPagination() {
    firstPageBtn.addEventListener('click', function () {
        if (currentPage > 1) {
            currentPage = 1;
            renderPrograms();
            updatePagination();
        }
    });

    prevPageBtn.addEventListener('click', function () {
        if (currentPage > 1) {
            currentPage--;
            renderPrograms();
            updatePagination();
        }
    });

    nextPageBtn.addEventListener('click', function () {
        const totalPages = Math.ceil(filteredPrograms.length / programsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderPrograms();
            updatePagination();
        }
    });

    lastPageBtn.addEventListener('click', function () {
        const totalPages = Math.ceil(filteredPrograms.length / programsPerPage);
        if (currentPage < totalPages) {
            currentPage = totalPages;
            renderPrograms();
            updatePagination();
        }
    });

    // Add click listeners for page numbers
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('page-number') && !e.target.id) {
            const pageNum = parseInt(e.target.textContent);
            if (pageNum !== currentPage) {
                currentPage = pageNum;
                renderPrograms();
                updatePagination();
            }
        }
    });
}

// Check if program is expired based on current date
function isProgramExpired(deadline) {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    return deadlineDate < today;
}

// Check if program deadline is near (within 30 days)
function isDeadlineNear(deadline) {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const daysUntilDeadline = Math.floor((deadlineDate - today) / (1000 * 60 * 60 * 24));
    return daysUntilDeadline > 0 && daysUntilDeadline <= 30;
}

// Shuffle array randomly (Fisher-Yates algorithm)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Sort programs by deadline (closest first, then active, then expired)
function sortProgramsByDeadline(programs) {
    const today = new Date();

    return programs.sort((a, b) => {
        const aDeadline = new Date(a.deadline);
        const bDeadline = new Date(b.deadline);

        // Check if programs are expired
        const aExpired = aDeadline < today;
        const bExpired = bDeadline < today;

        // Active programs come before expired ones
        if (aExpired && !bExpired) return 1;
        if (!aExpired && bExpired) return -1;

        // Both are active or both are expired, sort by deadline
        return aDeadline - bDeadline;
    });
}

// Shuffle programs initially, then sort by deadline
function shuffleAndSortPrograms() {
    // First shuffle randomly
    const shuffledPrograms = shuffleArray(programsData);

    // Then sort by deadline
    filteredPrograms = sortProgramsByDeadline(shuffledPrograms);
}

// Apply filters automatically including search
function applyFilters() {
    // Start with all programs
    let programs = [...programsData];

    // Apply language filter if not 'all'
    if (activeFilters.language !== 'all') {
        programs = programs.filter(program => program.language === activeFilters.language);
    }

    // Apply other filters
    filteredPrograms = programs.filter(program => {
        let matches = true;

        // Search filter
        if (searchTerm) {
            const searchableFields = [
                program.specialization.toLowerCase(),
                program.programName.toLowerCase(),
                program.university.toLowerCase(),
                program.degreeLevel.toLowerCase(),
                program.acceptancePeriod.toLowerCase()
            ];
            matches = matches && searchableFields.some(field => field.includes(searchTerm));
        }

        // Specialization filter
        if (activeFilters.specialization !== 'all') {
            const programSpecialization = program.specialization.toLowerCase().replace(/\s+/g, '-');
            matches = matches && programSpecialization === activeFilters.specialization;
        }

        // Degree filter
        if (activeFilters.degree !== 'all') {
            const programDegree = program.degreeLevel.toLowerCase();
            matches = matches && programDegree === activeFilters.degree;
        }

        // Year filter
        if (activeFilters.year !== 'all') {
            matches = matches && program.year === activeFilters.year;
        }

        return matches;
    });

    // Sort filtered programs by deadline
    filteredPrograms = sortProgramsByDeadline(filteredPrograms);

    renderPrograms();
    updateResultsCount();
    updatePagination();
}

// Filter universities based on search term and filters
function filterUniversities() {
    let filtered = [...universitiesData];

    // Apply search filter
    if (searchTerm) {
        filtered = filtered.filter(university => {
            const searchableFields = [
                university.name.toLowerCase(),
                university.location.toLowerCase(),
                university.brief.toLowerCase(),
                university.fullDescription.toLowerCase()
            ];
            return searchableFields.some(field => field.includes(searchTerm));
        });
    }

    // Apply city filter
    if (activeFilters.city !== 'all') {
        filtered = filtered.filter(university => university.city === activeFilters.city);
    }

    // Apply rating filter
    if (activeFilters.rating !== 'all') {
        const minRating = parseFloat(activeFilters.rating);
        filtered = filtered.filter(university => university.rating >= minRating);
    }

    // Apply students filter
    if (activeFilters.students !== 'all') {
        filtered = filtered.filter(university => university.studentSize === activeFilters.students);
    }

    // Apply founded filter
    if (activeFilters.founded !== 'all') {
        filtered = filtered.filter(university => university.foundedCategory === activeFilters.founded);
    }

    filteredUniversities = filtered;
    universitiesCount.textContent = `${filteredUniversities.length} university${filteredUniversities.length !== 1 ? 'ies' : ''} found`;
    renderUniversities();

    return filtered;
}

// Render universities
function renderUniversities() {
    universitiesContainer.innerHTML = '';

    if (filteredUniversities.length === 0) {
        universitiesContainer.innerHTML = `
            <div class="no-universities-message">
                <i class="fas fa-university"></i>
                <h3>No universities found</h3>
                <p>Try adjusting your search terms or filters to find matching universities</p>
            </div>
        `;
        return;
    }

    filteredUniversities.forEach(university => {
        const universityCard = createUniversityCard(university);
        universitiesContainer.appendChild(universityCard);
    });

    // Initialize gallery navigation
    initializeGalleryNavigation();
}

// Create university card with gallery functionality
function createUniversityCard(university) {
    const card = document.createElement('div');
    card.className = 'university-card';

    // Generate star rating HTML
    const starsHTML = generateStars(university.rating);

    card.innerHTML = `
        <div class="university-header" style="background: linear-gradient(135deg, ${university.color}, ${adjustColor(university.color, -20)});">
            <div class="university-logo">
                <i class="${university.logoIcon}"></i>
            </div>
            <div class="university-title">
                <h4>${university.name}</h4>
                <div class="university-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${university.location}</span>
                </div>
                <div class="university-rating">
                    <div class="stars">${starsHTML}</div>
                    <span class="rating-number">${university.rating}/5</span>
                </div>
            </div>
        </div>
        
        <div class="university-content">
            <div class="university-brief" id="brief-${university.id}">
                ${university.brief}
            </div>
            
            <button class="read-more-btn" data-university-id="${university.id}">
                <i class="fas fa-chevron-down"></i>
                <span>Read More</span>
            </button>
            
            <div class="university-stats">
                <div class="stat-item">
                    <span class="stat-value">${university.founded}</span>
                    <span class="stat-label">Founded</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${university.students}</span>
                    <span class="stat-label">Students</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${getCurrentYear() - university.founded}+</span>
                    <span class="stat-label">Years</span>
                </div>
            </div>
            
            <div class="university-gallery">
                <div class="gallery-title">
                    <i class="fas fa-images"></i>
                    <span>University Gallery</span>
                </div>
                <div class="gallery-slider" id="gallery-${university.id}">
                    ${university.images.map((img, index) => `
                        <div class="gallery-item" data-university-id="${university.id}" data-image-index="${index}">
                            <img src="${img}" alt="${university.name} - Image ${index + 1}" loading="lazy">
                        </div>
                    `).join('')}
                </div>
                <button class="gallery-nav prev" data-gallery="gallery-${university.id}">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button class="gallery-nav next" data-gallery="gallery-${university.id}">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

// Initialize gallery navigation
function initializeGalleryNavigation() {
    // Read more buttons
    document.querySelectorAll('.read-more-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const universityId = this.getAttribute('data-university-id');
            const briefElement = document.getElementById(`brief-${universityId}`);
            const university = universitiesData.find(u => u.id == universityId);

            if (briefElement.classList.contains('expanded')) {
                briefElement.classList.remove('expanded');
                briefElement.textContent = university.brief;
                this.innerHTML = '<i class="fas fa-chevron-down"></i><span>Read More</span>';
            } else {
                briefElement.classList.add('expanded');
                briefElement.textContent = university.fullDescription;
                this.innerHTML = '<i class="fas fa-chevron-up"></i><span>Read Less</span>';
            }
        });
    });

    // Gallery navigation arrows
    document.querySelectorAll('.gallery-nav').forEach(nav => {
        nav.addEventListener('click', function () {
            const galleryId = this.getAttribute('data-gallery');
            const gallery = document.getElementById(galleryId);
            const isPrev = this.classList.contains('prev');
            const scrollAmount = 150;

            if (isPrev) {
                gallery.scrollLeft -= scrollAmount;
            } else {
                gallery.scrollLeft += scrollAmount;
            }
        });
    });

    // Gallery image click to open modal
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function () {
            const universityId = parseInt(this.getAttribute('data-university-id'));
            const imageIndex = parseInt(this.getAttribute('data-image-index'));
            openGalleryModal(universityId, imageIndex);
        });
    });
}

// Open gallery modal
function openGalleryModal(universityId, imageIndex = 0) {
    const university = universitiesData.find(u => u.id === universityId);
    if (!university) return;

    currentGalleryUniversity = university;
    currentGalleryIndex = imageIndex;

    // Update modal title
    galleryModalTitle.textContent = `${university.name} Gallery`;
    galleryModalSubtitle.textContent = university.location;

    // Update main image
    updateGalleryImage();

    // Update thumbnails
    updateGalleryThumbnails();

    // Show modal
    universityGalleryModal.classList.add('active');
}

// Update gallery image
function updateGalleryImage() {
    if (!currentGalleryUniversity) return;

    const imageUrl = currentGalleryUniversity.images[currentGalleryIndex];
    currentGalleryImage.src = imageUrl;
    currentGalleryImage.alt = `${currentGalleryUniversity.name} - Image ${currentGalleryIndex + 1}`;

    // Update counter
    galleryCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryUniversity.images.length}`;

    // Update button states
    prevGalleryBtn.disabled = currentGalleryIndex === 0;
    nextGalleryBtn.disabled = currentGalleryIndex === currentGalleryUniversity.images.length - 1;
}

// Update gallery thumbnails
function updateGalleryThumbnails() {
    galleryThumbnails.innerHTML = '';

    currentGalleryUniversity.images.forEach((image, index) => {
        const thumbnail = document.createElement('div');
        thumbnail.className = `gallery-thumbnail ${index === currentGalleryIndex ? 'active' : ''}`;
        thumbnail.setAttribute('data-index', index);

        thumbnail.innerHTML = `
            <img src="${image}" alt="${currentGalleryUniversity.name} - Thumbnail ${index + 1}">
        `;

        thumbnail.addEventListener('click', () => {
            currentGalleryIndex = index;
            updateGalleryImage();
            updateGalleryThumbnails();
        });

        galleryThumbnails.appendChild(thumbnail);
    });
}

// Navigate gallery
function navigateGallery(direction) {
    if (!currentGalleryUniversity) return;

    const newIndex = currentGalleryIndex + direction;
    if (newIndex >= 0 && newIndex < currentGalleryUniversity.images.length) {
        currentGalleryIndex = newIndex;
        updateGalleryImage();
        updateGalleryThumbnails();
    }
}

// Open fullscreen gallery
function openFullscreenGallery() {
    if (!currentGalleryUniversity) return;

    // Update fullscreen image
    fullscreenImage.src = currentGalleryUniversity.images[currentGalleryIndex];
    fullscreenImage.alt = `${currentGalleryUniversity.name} - Image ${currentGalleryIndex + 1}`;

    // Update counter
    fullscreenCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryUniversity.images.length}`;

    // Show fullscreen gallery
    fullscreenGallery.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close fullscreen gallery
function closeFullscreenGallery() {
    fullscreenGallery.classList.remove('active');
    document.body.style.overflow = '';
}

// Navigate fullscreen gallery
function navigateFullscreenGallery(direction) {
    if (!currentGalleryUniversity) return;

    const newIndex = currentGalleryIndex + direction;
    if (newIndex >= 0 && newIndex < currentGalleryUniversity.images.length) {
        currentGalleryIndex = newIndex;

        // Update both gallery and fullscreen views
        updateGalleryImage();
        updateGalleryThumbnails();

        // Update fullscreen view
        fullscreenImage.src = currentGalleryUniversity.images[currentGalleryIndex];
        fullscreenImage.alt = `${currentGalleryUniversity.name} - Image ${currentGalleryIndex + 1}`;
        fullscreenCounter.textContent = `${currentGalleryIndex + 1} / ${currentGalleryUniversity.images.length}`;
    }
}

// Download current image
function downloadCurrentImage() {
    if (!currentGalleryUniversity) return;

    const imageUrl = currentGalleryUniversity.images[currentGalleryIndex];
    const fileName = `${currentGalleryUniversity.name.replace(/\s+/g, '_')}_${currentGalleryIndex + 1}.jpg`;

    // Create a temporary link element
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = fileName;
    link.target = '_blank';

    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    alert(`Downloading: ${fileName}`);
}

// Generate star rating HTML
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }

    return stars;
}

// Adjust color brightness
function adjustColor(color, amount) {
    let usePound = false;

    if (color[0] === "#") {
        color = color.slice(1);
        usePound = true;
    }

    const num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;

    r = r < 0 ? 0 : r > 255 ? 255 : r;
    g = g < 0 ? 0 : g > 255 ? 255 : g;
    b = b < 0 ? 0 : b > 255 ? 255 : b;

    return (usePound ? "#" : "") + (b | (g << 8) | (r << 16)).toString(16).padStart(6, '0');
}

// Get current year
function getCurrentYear() {
    return new Date().getFullYear();
}

// Update results count
function updateResultsCount() {
    const count = filteredPrograms.length;
    resultsCount.textContent = `${count} program${count !== 1 ? 's' : ''} found`;
}

// Update pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredPrograms.length / programsPerPage);
    const paginationContainer = document.querySelector('.pagination-buttons');

    // Remove existing page numbers except first/prev/next/last
    const existingPageNumbers = document.querySelectorAll('.page-number:not(#firstPage):not(#prevPage):not(#nextPage):not(#lastPage)');
    existingPageNumbers.forEach(btn => btn.remove());

    // Clear all page numbers
    const pageButtons = document.querySelectorAll('.page-number');
    pageButtons.forEach(btn => {
        if (!btn.id) btn.remove();
    });

    // Add page numbers with max 5 pages shown
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    // Add new page numbers
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `pagination-btn page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;

        // Insert before next page button
        paginationContainer.insertBefore(pageBtn, nextPageBtn);
    }

    // Update button states
    firstPageBtn.disabled = currentPage === 1 || totalPages === 0;
    prevPageBtn.disabled = currentPage === 1 || totalPages === 0;
    nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    lastPageBtn.disabled = currentPage === totalPages || totalPages === 0;

    // Update pagination info
    const startIndex = (currentPage - 1) * programsPerPage;
    const endIndex = Math.min(startIndex + programsPerPage, filteredPrograms.length);
    const totalPrograms = filteredPrograms.length;

    if (totalPrograms > 0) {
        paginationInfo.textContent = `Showing ${startIndex + 1}-${endIndex} of ${totalPrograms} programs`;
    } else {
        paginationInfo.textContent = `No programs found`;
    }
}

// Render programs
function renderPrograms() {
    const startIndex = (currentPage - 1) * programsPerPage;
    const endIndex = startIndex + programsPerPage;
    const programsToShow = filteredPrograms.slice(startIndex, endIndex);

    programsContainer.innerHTML = '';

    if (programsToShow.length === 0) {
        programsContainer.innerHTML = `
            <div class="no-programs-message">
                <i class="fas fa-search"></i>
                <h3>No scholarship programs found</h3>
                <p>Try adjusting your filters or search terms to find matching programs</p>
                <button class="clear-filters-btn" style="margin-top: 20px; width: auto;" id="clearFiltersFromMessage">
                    <i class="fas fa-times-circle"></i> Clear All Filters
                </button>
            </div>
        `;

        // Add event listener to clear filters button
        document.getElementById('clearFiltersFromMessage')?.addEventListener('click', function () {
            document.getElementById('clearFilters').click();
        });

        return;
    }

    programsToShow.forEach((program, index) => {
        const row = document.createElement('div');
        const isExpired = isProgramExpired(program.deadline) || !program.isActive;
        const isNearDeadline = !isExpired && isDeadlineNear(program.deadline);

        row.className = `table-row ${isExpired ? 'expired' : ''} ${isNearDeadline ? 'near-deadline' : ''}`;

        const serialNumber = startIndex + index + 1;

        row.innerHTML = `
            <div class="table-cell serial-number">${serialNumber}</div>
            <div class="table-cell">
                <span class="specialization-badge">${program.specialization}</span>
            </div>
            <div class="table-cell">
                <strong>${program.programName}</strong>
                <div class="university-name">${program.university}</div>
            </div>
            <div class="table-cell">
                <span class="degree-badge">${program.degreeLevel}</span>
            </div>
            <div class="table-cell">${program.acceptancePeriod}</div>
            <div class="table-cell">${program.age}</div>
            <div class="table-cell ${isExpired ? 'deadline-cell' : ''}">
                ${formatDate(program.deadline)}
                ${isExpired ? '<div style="font-size: 10px; color: var(--danger-color); margin-top: 2px;">Expired</div>' : ''}
                ${isNearDeadline ? '<div style="font-size: 10px; color: var(--warning-color); margin-top: 2px;">Deadline Soon</div>' : ''}
            </div>
            <div class="table-cell">
                <button class="details-btn-table" data-program-id="${program.id}">
                    <i class="fas fa-eye"></i> View
                </button>
            </div>
            <div class="table-cell">
                <button class="apply-btn-table" 
                        data-program-id="${program.id}"
                        ${isExpired ? 'disabled' : ''}>
                    <i class="fab fa-whatsapp"></i> Apply
                </button>
            </div>
        `;

        programsContainer.appendChild(row);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Details button click
    programsContainer.addEventListener('click', function (e) {
        if (e.target.closest('.details-btn-table')) {
            const programId = parseInt(e.target.closest('.details-btn-table').getAttribute('data-program-id'));
            showProgramDetails(programId);
        }
    });

    // Apply button click
    programsContainer.addEventListener('click', function (e) {
        if (e.target.closest('.apply-btn-table') && !e.target.closest('.apply-btn-table').disabled) {
            const programId = parseInt(e.target.closest('.apply-btn-table').getAttribute('data-program-id'));
            applyToProgram(programId);
        }
    });

    // Modal close buttons
    const modalCloseButtons = document.querySelectorAll('.program-modal-close, .modal-close-btn');
    modalCloseButtons.forEach(button => {
        button.addEventListener('click', function () {
            programDetailsModal.classList.remove('active');
        });
    });

    // Modal overlay click
    programDetailsModal.addEventListener('click', function (e) {
        if (e.target === programDetailsModal) {
            programDetailsModal.classList.remove('active');
        }
    });

    // Modal apply button
    modalApplyBtn.addEventListener('click', function () {
        const programId = parseInt(modalApplyBtn.getAttribute('data-program-id'));
        applyToProgram(programId);
    });

    // Download buttons in modal
    const downloadAllBtn = document.querySelector('.modal-download-btn');
    if (downloadAllBtn) {
        downloadAllBtn.addEventListener('click', function () {
            alert('All documents will be downloaded as a ZIP file.\n\nNote: This is a demo feature. In production, this would initiate a ZIP file download.');
        });
    }

    // Document download buttons with dynamic path
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const documentType = this.getAttribute('data-document');
            const documentPath = DOCUMENTS_PATH + documentType + ".pdf";
            downloadDocument(documentPath, documentType);
        });
    });
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Download document function
function downloadDocument(path, documentName) {
    alert(`Downloading ${documentName} from: ${path}\n\nNote: In production, this would initiate a file download.`);
}

// Show program details in modal
function showProgramDetails(programId) {
    const program = programsData.find(p => p.id === programId);
    if (!program) return;

    // Check if program is expired
    const isExpired = isProgramExpired(program.deadline) || !program.isActive;

    // Update modal content
    document.getElementById('modalProgramName').textContent = program.programName;
    document.getElementById('modalProgramName2').textContent = program.programName;
    document.getElementById('modalUniversity').textContent = program.university;
    document.getElementById('modalUniversityDetail').textContent = program.university;
    document.getElementById('modalSpecialization').textContent = program.specialization;
    document.getElementById('modalSpecializationTag').textContent = program.specialization;
    document.getElementById('modalDegreeLevel').textContent = program.degreeLevel;
    document.getElementById('modalDegreeTag').textContent = program.degreeLevel;
    document.getElementById('modalAcceptancePeriod').textContent = program.acceptancePeriod;
    document.getElementById('modalAge').textContent = program.age;
    document.getElementById('modalDeadline').textContent = formatDate(program.deadline);
    document.getElementById('modalApplicationFee').textContent = program.applicationFee;

    // Update language tag
    const languageText = program.language === 'chinese' ? 'Chinese' : 'English';
    document.getElementById('modalLanguageTag').textContent = languageText;
    document.getElementById('modalLanguage').textContent = languageText;

    // Update scholarship features
    const featuresContainer = document.getElementById('scholarshipFeatures');
    featuresContainer.innerHTML = '';
    program.features.forEach(feature => {
        const featureItem = document.createElement('div');
        featureItem.className = 'feature-item';
        featureItem.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${feature}</span>
        `;
        featuresContainer.appendChild(featureItem);
    });

    // Update financial information dynamically
    updateFinancialInfo(program.financialInfo || []);

    // Set program ID on apply button
    modalApplyBtn.setAttribute('data-program-id', programId);

    // Disable apply button if program is expired
    if (isExpired) {
        modalApplyBtn.disabled = true;
        modalApplyBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Program Expired';
    } else {
        modalApplyBtn.disabled = false;
        modalApplyBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Apply via WhatsApp';
    }

    // Show modal
    programDetailsModal.classList.add('active');
}

// Update financial information dynamically
function updateFinancialInfo(financialData) {
    feesGrid.innerHTML = '';

    if (financialData.length === 0) {
        // Use default data if no custom data
        const defaultData = [
            { label: "Original Tuition", value: "$15,000/year" },
            { label: "After Scholarship", value: "$5,000/year" },
            { label: "Accommodation", value: "$2,000/semester" },
            { label: "Meal Plan", value: "$1,200/semester" }
        ];
        createFeeItems(defaultData);
    } else {
        createFeeItems(financialData);
    }
}

// Create fee items
function createFeeItems(feeData) {
    feeData.forEach(item => {
        const feeItem = document.createElement('div');
        feeItem.className = 'fee-item';

        const isSpecial = item.label.toLowerCase().includes('scholarship') ||
            item.label.toLowerCase().includes('after') ||
            item.label.toLowerCase().includes('final') ||
            item.label.toLowerCase().includes('net');

        feeItem.innerHTML = `
            <span class="fee-label">${item.label}</span>
            <span class="fee-value ${isSpecial ? 'scholarship' : ''}">${item.value}</span>
        `;

        feesGrid.appendChild(feeItem);
    });
}

// Apply to program via WhatsApp
function applyToProgram(programId) {
    const program = programsData.find(p => p.id === programId);
    if (!program) return;

    const phoneNumber = "8619505273290"; // WhatsApp number
    const message = `Hello Al-Hamdani Agency, I would like to apply for the ${program.degreeLevel} scholarship in the ${program.programName} program.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, '_blank');
}

// Function to update documents path
function updateDocumentsPath(newPath) {
    DOCUMENTS_PATH = newPath;
    console.log('Documents path updated to:', DOCUMENTS_PATH);
}