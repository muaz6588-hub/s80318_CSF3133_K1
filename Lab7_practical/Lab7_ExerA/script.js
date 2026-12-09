// 4. Automatic Slideshow
let index = 0;
function startSlideshow() {
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    index++;
    if (index > slides.length) {
        index = 1;
    }
    slides[index - 1].style.display = "block";
    setTimeout(startSlideshow, 3000); // Change image every 3 seconds
}
startSlideshow();

// 6. Progress Bar Update
let progress = 70;
function increaseProgress() {
    progress = progress >= 100 ? 10 : progress + 10;
    document.getElementById("myBar").style.width = progress + "%";
    document.getElementById("percentText").innerText = progress + "%";
}

// 7. Collapsible Section
let buttons = document.getElementsByClassName("collapsible");
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        let content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}