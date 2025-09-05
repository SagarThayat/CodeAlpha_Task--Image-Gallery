// Upload button
const uploadBtn = document.getElementById("uploadBtn");
const imageInput = document.getElementById("imageInput");
const gallery = document.getElementById("gallery");

uploadBtn.addEventListener("click", () => {
    imageInput.click();
});

imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const div = document.createElement("div");
            div.classList.add("gallery-item");
            div.innerHTML = `
        <button class="delete-btn">❌</button>
        <img src="${e.target.result}" alt="Uploaded">
        <span class="category-badge">Custom</span>
        <div class="caption-overlay">New Image</div>
      `;
            gallery.appendChild(div);
            attachLightboxEvents();
            attachDeleteEvents();
            attachCaptionEdit();
        };
        reader.readAsDataURL(file);
    }
});

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let images = [];

function attachLightboxEvents() {
    images = Array.from(document.querySelectorAll(".gallery-item img"));
    images.forEach((img, index) => {
        img.onclick = () => {
            currentIndex = index;
            showImage();
            lightbox.classList.add("active");
        };
    });
}

function showImage() {
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt;
}

closeBtn.onclick = () => lightbox.classList.remove("active");
prevBtn.onclick = () => { currentIndex = (currentIndex - 1 + images.length) % images.length; showImage(); };
nextBtn.onclick = () => { currentIndex = (currentIndex + 1) % images.length; showImage(); };

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("active");
});

// Toolbar functions
document.getElementById("downloadBtn").onclick = () => {
    const link = document.createElement("a");
    link.href = lightboxImg.src;
    link.download = "downloaded-image.jpg";
    link.click();
};

document.getElementById("zoomBtn").onclick = () => {
    lightboxImg.style.transform = lightboxImg.style.transform === "scale(1.5)" ? "scale(1)" : "scale(1.5)";
};

document.getElementById("shareBtn").onclick = async () => {
    if (navigator.share) {
        await navigator.share({
            title: "Check this image",
            url: lightboxImg.src
        });
    } else {
        alert("Sharing not supported in this browser");
    }
};

// Delete Button
function attachDeleteEvents() {
    const deleteBtns = document.querySelectorAll(".delete-btn");
    deleteBtns.forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation(); // prevent lightbox open
            btn.parentElement.remove();
            attachLightboxEvents(); // refresh images
        };
    });
}

// Editable Captions
function attachCaptionEdit() {
    const captions = document.querySelectorAll(".caption-overlay");
    captions.forEach(caption => {
        caption.ondblclick = () => {
            caption.setAttribute("contenteditable", "true");
            caption.focus();
        };
        caption.onblur = () => {
            caption.removeAttribute("contenteditable");
        };
        caption.onkeydown = (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                caption.blur();
            }
        };
    });
}

// Initialize
attachLightboxEvents();
attachDeleteEvents();
attachCaptionEdit();
