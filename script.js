const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
);

const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");

const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentFilter = "all";
let currentIndex = 0;


/* FILTER + SEARCH */

function updateGallery() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    galleryItems.forEach(item => {

        const category = item.dataset.category;

        const image = item.querySelector("img");

        const title =
            image.dataset.title.toLowerCase();

        const matchesFilter =
            currentFilter === "all" ||
            category === currentFilter;

        const matchesSearch =
            title.includes(searchText) ||
            category.includes(searchText);

        if (matchesFilter && matchesSearch) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });
}


/* FILTER BUTTONS */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        updateGallery();

    });

});


/* SEARCH */

searchInput.addEventListener(
    "input",
    updateGallery
);


/* OPEN LIGHTBOX */

function openLightbox(index) {

    const item = galleryItems[index];

    const image = item.querySelector("img");

    lightboxImg.src = image.src;

    lightboxImg.alt = image.alt;

    lightboxTitle.textContent =
        image.dataset.title;

    lightboxCategory.textContent =
        image.dataset.category;

    currentIndex = index;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}


/* CLOSE LIGHTBOX */

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


/* IMAGE CLICK */

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        openLightbox(index);

    });

});


/* CLOSE BUTTON */

closeBtn.addEventListener(
    "click",
    closeLightbox
);


/* CLICK OUTSIDE */

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* NEXT */

function showNext() {

    currentIndex++;

    if (currentIndex >= galleryItems.length) {

        currentIndex = 0;

    }

    openLightbox(currentIndex);
}


/* PREVIOUS */

function showPrevious() {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex =
            galleryItems.length - 1;

    }

    openLightbox(currentIndex);
}


nextBtn.addEventListener(
    "click",
    showNext
);

prevBtn.addEventListener(
    "click",
    showPrevious
);


/* KEYBOARD */

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showNext();
    }

    if (event.key === "ArrowLeft") {
        showPrevious();
    }

});


/* START */

updateGallery();