window.addEventListener("DOMContentLoaded", () => {
    console.log("=== botunnya.js が読み込まれました ===");

    const volumeBtn = document.getElementById("volume-btn");
    const volumeImg = document.getElementById("volume-img");
    const playBtn = document.getElementById("play-btn");
    const playing = document.getElementById("play-img");

    let volumeLevel = 0;
    const volumes = [0.2, 0.6, 1.0];
    const volIcons = [
        "音量小.png",
        "音量中.png",
        "音量大.png"
    ];

    window.updateVolume = function() {
        if (window.player) {
            player.volume = volumes[volumeLevel];
        }
        if (volumeImg) {
            volumeImg.src = volIcons[volumeLevel];
        }

        document.body.className = "";

        if (volumeLevel === 0) {
            document.body.classList.add("vol-low");
        } else if (volumeLevel === 1) {
            document.body.classList.add("vol-medium");
        } else if (volumeLevel === 2) {
            document.body.classList.add("vol-high");
        }
    };

    // ───【重要】要素が存在するかチェックしてからイベントを登録する（安全弁） ───
    if (volumeBtn) {
        volumeBtn.addEventListener("click", () => {
            volumeLevel = (volumeLevel + 1) % 3;
            updateVolume();
        });
        console.log("〇 音量ボタンの登録に成功しました");
    } else {
        console.warn("⚠ 音量ボタンがまだ画面に見つかりません（後で再試行します）");
    }

    if (playBtn) {
        playBtn.addEventListener("click", () => {
            if (!window.player) return;

            if (player.isPlaying) {
                player.requestPause();
                if (playing) playing.src = "再生.png";
            } else {
                player.requestPlay();
                if (playing) playing.src = "一時停止.png";
            }
        });
        console.log("〇 再生ボタンの登録に成功しました");
    } else {
        console.warn("⚠ 再生ボタンがまだ画面に見つかりません");
    }
});