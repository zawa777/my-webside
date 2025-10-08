document.addEventListener("DOMContentLoaded", () => {
    const musicIcon = document.getElementById("musicIcon");
    const bgMusic = document.getElementById("bgMusic");
    const iconImg = musicIcon.querySelector("img");

    let isPlaying = false;

    // 嘗試播放（部分瀏覽器會禁止自動播放）
    bgMusic.volume = 0.5; // 音量 50%
    bgMusic.play().then(() => {
        isPlaying = true;
        iconImg.style.animation = "spin 3s linear infinite";
    }).catch(err => {
        console.log("自動播放被阻擋，等待使用者點擊啟動音樂");
    });

    // 點擊 icon 切換播放/暫停
    musicIcon.addEventListener("click", () => {
        if (isPlaying) {
            bgMusic.pause();
            iconImg.style.animation = "none";
        } else {
            bgMusic.play();
            iconImg.style.animation = "spin 3s linear infinite";
        }
        isPlaying = !isPlaying;
    });
});
