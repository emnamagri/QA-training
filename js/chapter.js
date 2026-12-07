
const chapters = {
    1: {
        title: "Fundamentals of Testing",
        description: "Understand the fundamentals, objectives and principles of software testing.",
        objectives: [
            "Understand the objectives of testing",
            "Differentiate testing from debugging",
            "Understand testing and quality assurance",
            "Identify errors, defects and failures",
            "Apply the seven testing principles"
        ],
        sections: [
            "What is Testing?",
            "Why is Testing Necessary?",
            "Testing Principles",
            "Test Activities, Testware and Roles",
            "Essential Skills and Good Practices"
        ]
    },

    2: {
        title: "Testing Throughout the SDLC",
        description: "Explore how testing activities are integrated into different software development life cycle models.",
        objectives: [
            "Understand testing in the SDLC",
            "Identify test levels and test types",
            "Understand confirmation and regression testing",
            "Understand maintenance testing"
        ],
        sections: [
            "Testing in the Context of an SDLC",
            "Test Levels and Test Types",
            "Testing in Different SDLC Models",
            "Confirmation Testing and Regression Testing",
            "Maintenance Testing"
        ]
    },

    3: {
        title: "Static Testing",
        description: "Discover how defects can be identified without executing the software.",
        objectives: [
            "Understand the fundamentals of static testing",
            "Recognize the benefits of static testing",
            "Understand the review process",
            "Identify different review types",
            "Understand the success factors for reviews"
        ],
        sections: [
            "Static Testing Basics",
            "Feedback and Review Process",
            "Review Types and Roles",
            "Success Factors for Reviews"
        ]
    },

    4: {
        title: "Test Analysis and Design",
        description: "Learn how to analyze test basis and design effective test cases using different techniques.",
        objectives: [
            "Understand test techniques",
            "Apply black-box test techniques",
            "Apply white-box test techniques",
            "Apply experience-based test techniques",
            "Understand collaboration-based test approaches"
        ],
        sections: [
            "Test Techniques Overview",
            "Black-Box Test Techniques",
            "White-Box Test Techniques",
            "Experience-Based Test Techniques",
            "Collaboration-Based Test Approaches"
        ]
    },

    5: {
        title: "Managing Test Activities",
        description: "Learn how to plan, monitor, control and manage testing activities effectively.",
        objectives: [
            "Understand test planning",
            "Monitor and control test progress",
            "Understand configuration management",
            "Identify and manage risks",
            "Understand defect management"
        ],
        sections: [
            "Test Planning",
            "Risk Management",
            "Test Monitoring and Control",
            "Configuration Management",
            "Defect Management"
        ]
    },

    6: {
        title: "Test Tools",
        description: "Discover the different types of tools and how they support software testing.",
        objectives: [
            "Understand tool support for testing",
            "Identify benefits and risks of test automation",
            "Understand tool selection and implementation"
        ],
        sections: [
            "Tool Support for Testing",
            "Benefits and Risks of Test Automation",
            "Selecting and Implementing Tools"
        ]
    }
};

// Identify the current chapter
const chapterNumber = Number(document.body.dataset.chapter);
const chapter = chapters[chapterNumber];

if (chapter) {

    // Update page title
    document.title = `Chapter ${chapterNumber} - ${chapter.title}`;

    // Display chapter information
    document.getElementById("chapter-number").textContent =
        `CHAPTER ${String(chapterNumber).padStart(2, "0")}`;

    document.getElementById("chapter-title").textContent =
        chapter.title;

    document.getElementById("chapter-description").textContent =
        chapter.description;

    document.getElementById("breadcrumb-title").textContent =
        chapter.title;

    // Display learning objectives
    document.getElementById("learning-objectives").innerHTML =
        chapter.objectives.map((objective, index) => `
            <div class="objective-card">
                <span>${String(index + 1).padStart(2, "0")}</span>
                <p>${objective}</p>
            </div>
        `).join("");

    // Display chapter sections
    document.getElementById("chapter-sections").innerHTML =
        chapter.sections.map((section, index) => `
            <article class="section-card">
                <span class="section-number">
                    ${chapterNumber}.${index + 1}
                </span>
                <h3>${section}</h3>
                <span class="section-arrow">→</span>
            </article>
        `).join("");

    // Previous chapter navigation
    const previous = document.getElementById("previous-chapter");

    if (chapterNumber > 1) {
        previous.href =
            `../chapitre-${chapterNumber - 1}/index.html`;
    } else {
        previous.hidden = true;
    }

    // Next chapter navigation
    const next = document.getElementById("next-chapter");

    if (chapterNumber < 6) {
        next.href =
            `../chapitre-${chapterNumber + 1}/index.html`;
    } else {
        next.hidden = true;
    }

} else {
    document.querySelector(".chapter-main").innerHTML =
        "<h1>Chapter not found</h1><a href='../../index.html'>Return home</a>";
}
