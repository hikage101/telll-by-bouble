// mediaElement を document.body から変更します
window.player = new TextAliveApp.Player({
    app: { token: "euevKIrLZxXP5eCW" },
    mediaElement: document.getElementById("media") 
});

const lyricContainer = document.getElementById("lylic-container");
const overlay = document.getElementById("loading-overlay");
const songInfo = document.getElementById("song-info");

let lastChar = null;

player.addListener({
    onAppReady: function(app) {
        if (!app.managed) {
            player.createFromSongUrl("https://piapro.jp/t/6W2N/20251215164617");
        }
    },

    onVideoReady: function() {
        overlay.classList.add("hidden");

        if (player.data && player.data.song) {
            songInfo.textContent = `🎵 "${player.data.song.name}" by ${player.data.song.artist.name}`;
        }

        // 楽曲準備完了時に、botun.js側で定義する初期音量を反映させる
        if (typeof updateVolume === "function") {
            updateVolume();
        }
    },

    onTimeUpdate: function(position) {
        const char = player.video.findChar(position);

        if (char && char !== lastChar) {
            lastChar = char;

            const circleElement = document.createElement("div");
            circleElement.className = "char-circle";

            const textElement = document.createElement("span");
            textElement.className = "char-text";
            textElement.textContent = char.text;

            circleElement.appendChild(textElement);
            lyricContainer.appendChild(circleElement);

            setTimeout(() => {
                circleElement.classList.add("fade-out");

                setTimeout(() => {
                    circleElement.remove();
                }, 500);
            }, 1500);
        }
    }
});