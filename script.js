window.addEventListener('DOMContentLoaded', () => {
    const shareButton = document.querySelector('.share-button');
    const shareSection = document.getElementById('share');

    shareButton.addEventListener('click', () => {
        shareSection.classList.toggle('share-active');
    });
});