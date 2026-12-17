document.addEventListener("DOMContentLoaded", () => {

    const galleries = document.querySelectorAll(".photo-gallery");

    if (galleries.length === 0) return;

    let photos = [];
    let currentIndex = 0;

    const lightbox = document.createElement("dialog");

    lightbox.className = "photo-lightbox";
    lightbox.setAttribute("aria-label", "Photo gallery");

    lightbox.innerHTML = `
        <button class="lightbox-close"
                aria-label="Close">&times;</button>

        <button class="lightbox-prev"
                aria-label="Previous">&#10094;</button>

        <img class="lightbox-image" alt="">

        <button class="lightbox-next"
                aria-label="Next">&#10095;</button>

        <div class="lightbox-counter"></div>
    `;

    document.body.appendChild(lightbox);

    const image = lightbox.querySelector(".lightbox-image");
    const counter = lightbox.querySelector(".lightbox-counter");

    function showPhoto(index) {
        currentIndex = (index + photos.length) % photos.length;

        image.src = photos[currentIndex].src;
        image.alt = photos[currentIndex].alt;

        counter.textContent =
            `${currentIndex + 1} / ${photos.length}`;
    }

    function openLightbox(index) {
        showPhoto(index);
        lightbox.showModal();
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.close();
    }

    function nextPhoto() {
        showPhoto(currentIndex + 1);
    }

    function prevPhoto() {
        showPhoto(currentIndex - 1);
    }

    galleries.forEach(gallery => {

        const items = Array.from(
            gallery.querySelectorAll(".gallery-item")
        );

        items.forEach((item, index) => {

            item.addEventListener("click", event => {

                event.preventDefault();

                photos = items.map(link => ({
                    src: link.href,
                    alt: link.querySelector("img").alt
                }));

                openLightbox(index);
            });
        });
    });

    lightbox.querySelector(".lightbox-close")
        .addEventListener("click", closeLightbox);

    lightbox.querySelector(".lightbox-prev")
        .addEventListener("click", prevPhoto);

    lightbox.querySelector(".lightbox-next")
        .addEventListener("click", nextPhoto);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    lightbox.addEventListener("close", () => {
        document.body.style.overflow = "";
    });

    document.addEventListener("keydown", event => {

        if (!lightbox.open) return;

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            prevPhoto();
        }
    });

});