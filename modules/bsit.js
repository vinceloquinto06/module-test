// const { createElement } = require("react");

const contentContainer = document.getElementById('content-container');

const info = [
    { icon: 'img/programming.png', title: 'Computer Programming' },
    { icon: 'img/lan.png', title: 'Network and Hardware' },
    { icon: 'img/database.png', title: 'Database' },
    { icon: 'img/cybersecurity.png', title: 'Cybersecurity & Information Assurance' },
    { icon: 'img/security.png', title: 'Systems Analysis and Design' },
    { icon: 'img/security.png', title: 'Systems Analysis and Design' }
];

if (!contentContainer) {
    console.warn('modules/bsit.js: #content-container not found in the DOM');
} else {
    info.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bsit-card';

        // card.setAttribute("data-aos", "fade-up");

        const img = document.createElement('img');
        img.src = item.icon;
        img.alt = item.title;
        img.className = 'bsit-card-img';

    const h4 = document.createElement('h4');
    h4.className = 'bsit-card-title';
    h4.textContent = item.title;

    const footer = document.createElement('div');
    footer.className = 'card-footer';
    // const btn = document.createElement('a');
    // btn.href = '#';
    // btn.className = 'card-btn';
    // btn.textContent = 'View';
    // footer.appendChild(btn);

    card.appendChild(img);
    card.appendChild(h4);
    card.appendChild(footer);

        contentContainer.appendChild(card);
    });
}

/* Notes:
 - Verify the image paths are correct relative to the page that includes this script.
 - Add CSS rules for .bsit-card, .bsit-card-img and .bsit-card-title to control layout.
*/

const majorContainer = document.getElementById('majorContainer');
const flexedCard = document.getElementById('flexedCard');

const major = [
    {icon: "/main/images/software.png", header: "Software Engineering",  info: "Master programming, deployment, and software best practices"},
    {icon: "/main/images/IS.png", header: "Information System Technology",  info: "Design learning system, integrate technology, and enhance education"},
    {icon: "/main/images/hardware.png", header: "Hardware and Networking", info: "Build, Maintain, and secure computer systems and networks"},
    {icon: "/main/images/bpo.png", header: "Service Management for Business Process Outsourcing(SMBPO)",  info: "Master communication, business processes, and global service delivery"},
];

major.forEach(majors =>{
    const major_cards = document.createElement('div');
    major_cards.className = "major-card";
    major_cards.setAttribute("data-aos", "fade-up");

    major_cards.innerHTML = `<img src="${majors.icon}" class="card_img">
                            <div class="columned">
                            <h3 class="card_header">${majors.header}</h3>
                            <p class="card_p">${majors.info}</p>
                            <button class='card-btn'>View</button>
                            </div>`;

    if (majorContainer) {
        majorContainer.appendChild(major_cards);
    }
})

// Safe scroll handler for majorContainer: guard existence and compute scaling per-item
// if (majorContainer) {
//     majorContainer.addEventListener('scroll', ()=>{
//         if(majorContainer.scrollLeft === 0){
//             majorContainer.scrollLeft = majorContainer.scrollWidth / 2;
//         }
//         else if(majorContainer.scrollLeft + majorContainer.offsetWidth >= majorContainer.scrollWidth){
//             majorContainer.scrollLeft = majorContainer.scrollWidth /  2 - majorContainer.offsetWidth;
//         }

//         let center = majorContainer.scrollLeft + majorContainer.offsetWidth / 2;
//         const majorCards = Array.from(majorContainer.querySelectorAll('.major-card'));
//         majorCards.forEach(major_card =>{
//             let cardCenter = major_card.offsetLeft + major_card.offsetWidth / 2;

//             let distance = Math.abs(center - cardCenter);

//             let scale = Math.max(1,1.5 - distance / 400);
//             major_card.style.transform = `scale(${scale})`;
//         })
//     })
// }

// Infinite scroll and auto-advance behavior removed.
// This script is now responsible only for creating .bsit-card and .major-card items.
