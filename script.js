// Project Data (Simulating JSON Response from Figma)
const projectData = {
    "_id": {
        "$oid": "63b64dc9e3b230ebb60a495d"
    },
    "_key": "topic:2085",
    "category": "Course",
    "cid": {
        "$numberDouble": "NaN"
    },
    "commitment": "4 hours",
    "commitment_type": "custom",
    "deadline": "",
    "description": "<p>Have you ever thought, Pareto's Law can be applied to everyday life? <br />&nbsp;Check this out: <a href=\"https://youtu.be/854PIivjlq4?si=eDTatUuzt6nJ7dYe\" target=\"_blank\" rel=\"noopener\">https://youtu.be/854PIivjlq4?si=eDTatUuzt6nJ7dYe</a></p>",
    "faqs": [],
    "globalTags": [],
    "isActive": true,
    "lastposttime": 0,
    "learning_outcomes": [
        "Bare minimum knowledge of project management",
        "4SA Concept",
        "How to manage a project ?"
    ],
    "mainPid": 0,
    "postcount": 0,
    "pre_requisites": [
        "An open mind to learn any concept",
        "Thought of Unlearning and Relearning "
    ],
    "project_image": "https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1114276/0413_What_is_a_Technical_Project_Manager_Luke_Social-21e35a2d56e9a696bd7cf0bacc9e8506.png",
    "short_description": "You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your life ?",
    "slug": "2085/technical-project-management",
    "status": "published",
    "tasks": [
        {
            "task_id": 18882,
            "task_title": "Explore the world of management",
            "task_description": "As a project manager, you play an important reole in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
            "status": "notworkyet",
            "assets": [
                {
                    "asset_id": 18883,
                    "asset_title": "Technical Project Management",
                    "asset_description": "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable\r\nStaggering Approach\r\n\r\n",
                    "asset_content": "https://www.youtube.com/embed/TiMRwri1xJ8",
                    "asset_type": "display_asset",
                    "asset_content_type": "video"
                },
                {
                    "asset_id": 18884,
                    "asset_title": "Threadbuild",
                    "asset_description": "Watch the video and threadbuild, and jot out key threads while watching the video",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "threadbuilder"
                },
                {
                    "asset_id": 18885,
                    "asset_title": "Structure your pointers",
                    "asset_description": "Write a 300 - 400 word article from your thread . Publish your understanding",
                    "asset_content": " ",
                    "asset_type": "input_asset",
                    "asset_content_type": "article"
                },
                {
                    "asset_id": 18886,
                    "asset_title": "4SA Method",
                    "asset_description": "To Explore more read more",
                    "asset_content": [
                        {
                            "heading": "Introduction",
                            "content": "The 4SA Method , How to bring a idea into progress ?",
                            "has_more": true
                        },
                        {
                            "heading": "Thread A",
                            "content": "How are you going to develop your stratergy ? Which method are you going to use to develop a stratergy ? What if the project is lengthy?",
                            "has_more": true
                        },
                        {
                            "heading": "Example 1",
                            "content": "You have a concept , How will you put into progress?",
                            "has_more": false
                        }
                    ],
                    "asset_type": "display_asset",
                    "asset_content_type": "article"
                }
            ]
        }
    ],
    "tid": 2085,
    "timestamp": 1672891849700,
    "title": "Technical Project Management",
    "type": "project",
    "video_url": "https://youtu.be/P00Q2BdPDZc"
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Layout Logic (Sidebar & Notice Board)
    initLayout();

    // 2. Render Dynamic Content
    renderProject(projectData);
});

function initLayout() {
    const journeyBoard = document.getElementById('journeyBoard');
    const toggleBtn = document.getElementById('jbToggleBtn');

    // Toggle Journey Board State
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            journeyBoard.classList.toggle('collapsed');
        });
    }

    // Notice Board Close Button
    const nbCloseBtn = document.querySelector('.nb-close');
    const noticeBoard = document.querySelector('.notice-board');
    if (nbCloseBtn && noticeBoard) {
        nbCloseBtn.addEventListener('click', () => {
            // Simple interaction for demo
            noticeBoard.style.display = noticeBoard.style.display === 'none' ? 'flex' : 'none';
        });
    }
}

function renderProject(data) {
    const mainTask = data.tasks[0]; // Assuming single task view for this page

    // Update Header/Summary info if needed (optional based on requirements)
    document.querySelector('.project-title').textContent = data.title;
    document.querySelector('.summary-box h3').textContent = mainTask.task_title;
    document.querySelector('.summary-box p').textContent = mainTask.task_description;

    // Render Assets
    const cardsGrid = document.querySelector('.cards-grid');
    cardsGrid.innerHTML = ''; // Clear existing static content

    mainTask.assets.forEach(asset => {
        const card = createAssetContainer(asset);
        cardsGrid.appendChild(card);
    });

    // Render Journey Board
    renderJourneyBoard(data);
}

function renderJourneyBoard(data) {
    const jbList = document.querySelector('.jb-content ul');
    if (!jbList) return;
    jbList.innerHTML = ''; // Clear static list

    const mainTask = data.tasks[0];

    // 1. Task Title (Clickable per requirement, bold)
    const taskLi = document.createElement('li');
    taskLi.className = 'jb-item active'; // Active usually implies current selection
    taskLi.innerHTML = `
        <span class="jb-bullet">1</span>
        <span class="jb-text">${mainTask.task_title}</span>
    `;
    jbList.appendChild(taskLi);

    // 2. Assets (Not clickable per requirement)
    mainTask.assets.forEach(asset => {
        const li = document.createElement('li');
        li.className = 'jb-item';
        li.innerHTML = `
            <span class="jb-bullet"></span>
            <span class="jb-text">${asset.asset_title}</span>
        `;
        jbList.appendChild(li);
    });
}

function createAssetContainer(asset) {
    const article = document.createElement('article');
    article.className = 'card';

    // Header
    const header = document.createElement('header');
    header.className = 'card-header';
    header.innerHTML = `
        <h3>${asset.asset_title}</h3>
        <i class="fa-solid fa-circle-info info-icon"></i>
    `;

    // Body
    const body = document.createElement('div');
    body.className = 'card-body';

    // Description (Expandable)
    const desc = document.createElement('div');
    desc.className = 'card-description';
    desc.innerHTML = `
        <div class="desc-header" style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;">
             <p><strong>Description:</strong> ${asset.asset_description}</p>
             <i class="fa-solid fa-angle-up desc-toggle"></i>
        </div>
    `;
    // Add toggle logic
    desc.querySelector('.desc-header').addEventListener('click', function () {
        const p = this.querySelector('p');
        const icon = this.querySelector('i');
        if (p.style.display === 'none') {
            p.style.display = 'block';
            icon.classList.remove('fa-angle-down');
            icon.classList.add('fa-angle-up');
        } else {
            p.style.display = 'none';
            icon.classList.remove('fa-angle-up');
            icon.classList.add('fa-angle-down');
        }
    });

    body.appendChild(desc);

    // Content Block
    const contentBlock = renderAssetContent(asset);
    if (contentBlock) {
        body.appendChild(contentBlock);
    }

    article.appendChild(header);
    article.appendChild(body);

    return article;
}

function renderAssetContent(asset) {
    const container = document.createElement('div');
    container.style.flexGrow = '1';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';

    // 1. Video Asset
    if (asset.asset_content_type === 'video') {
        container.className = 'video-container';
        const iframe = document.createElement('iframe');
        iframe.width = '100%';
        iframe.height = '300px'; // Adjusted height
        iframe.src = asset.asset_content;
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.style.border = 'none';
        container.appendChild(iframe);
        return container;
    }

    // 2. Threadbuilder
    if (asset.asset_content_type === 'threadbuilder') {
        container.className = 'thread-section';
        container.innerHTML = `
            <div class="thread-header">
                <i class="fa-solid fa-angle-up"></i>
                <span>Thread A</span>
            </div>
            <div class="thread-inputs">
                <div class="input-group">
                    <label>Sub thread 1</label>
                    <textarea placeholder="Enter Text here"></textarea>
                </div>
                <div class="input-group">
                    <label>Sub Interpretation 1</label>
                    <textarea placeholder="Enter Text here"></textarea>
                </div>
            </div>
             <div class="thread-actions">
                <div class="action-icons">
                    <i class="fa-solid fa-lightbulb"></i>
                    <i class="fa-solid fa-message"></i>
                    <i class="fa-solid fa-circle-question"></i>
                    <i class="fa-solid fa-spa"></i>
                </div>
                <div class="select-wrapper">
                    <select><option>Select Categ</option></select>
                    <select><option>Select Proces</option></select>
                </div>
            </div>
            <button class="btn-add-subthread">+ Sub-thread</button>
            <div class="summary-input">
                <label>Summary for Thread A</label>
                <textarea placeholder="Enter Text Here"></textarea>
            </div>
        `;
        return container;
    }

    // 3. Article (Editor)
    if (asset.asset_content_type === 'article' && asset.asset_type === 'input_asset') {
        container.className = 'editor-container';
        container.innerHTML = `
            <div class="input-group">
                <label>Title</label>
                <input type="text" class="editor-title-input">
            </div>
            <div class="input-group">
                <label>Content</label>
                <div class="rich-editor">
                    <div class="editor-toolbar">
                        <span>File</span> <span>Edit</span> <span>View</span> <span>Insert</span> <span>Format</span> <span>Tools</span> <span>Table</span> <span>Help</span>
                    </div>
                    <div class="editor-icons">
                        <i class="fa-solid fa-arrow-left"></i>
                        <i class="fa-solid fa-arrow-right"></i>
                        <i class="fa-solid fa-maximize"></i>
                        <span class="editor-dots">...</span>
                    </div>
                    <textarea class="editor-content-area"></textarea>
                </div>
            </div>
         `;
        return container;
    }

    // 4. 4SA Method (Article Display)
    if (asset.asset_content_type === 'article' && asset.asset_type === 'display_asset') {
        container.className = 'accordion';

        // If content is an array (structured data), render dynamically
        if (Array.isArray(asset.asset_content)) {
            asset.asset_content.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'accordion-item';
                itemDiv.innerHTML = `
                    <div class="accordion-header">
                        <i class="fa-solid fa-angle-up"></i>
                        <span>${item.heading}</span>
                    </div>
                    <div class="accordion-content">
                        <p>${item.content}</p>
                        ${item.has_more ? '<a href="#" class="read-more">See More</a>' : ''}
                    </div>
                `;
                container.appendChild(itemDiv);
            });
        } else {
            // Fallback for simple string content (or url)
            container.innerHTML = `<div class="accordion-content"><p>${asset.asset_content}</p></div>`;
        }

        // Add local accordion logic to this new element
        const headers = container.querySelectorAll('.accordion-header');
        headers.forEach(h => {
            // Default state: 'Introduction' open? Or all closed? Design shows Intro open.
            // Let's keep default behavior (closed or first open if logic added)
            // Actually, verify_dynamic_content showed them open? 
            // Logic below toggles.
            h.addEventListener('click', function () {
                const content = this.nextElementSibling;
                const icon = this.querySelector('i');
                content.style.display = content.style.display === 'none' ? 'block' : 'none';
                icon.classList.toggle('fa-angle-up');
                icon.classList.toggle('fa-angle-down');
            });
        });

        return container;
    }

    return container;
}
