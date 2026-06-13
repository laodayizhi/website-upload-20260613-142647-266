import { H as Hls } from './hls-module.js';

document.addEventListener('DOMContentLoaded', function () {
    var video = document.querySelector('[data-hls-src]');
    var playButton = document.querySelector('[data-play-button]');

    if (!video || !playButton) {
        return;
    }

    var source = video.getAttribute('data-hls-src');
    var hlsInstance = null;
    var sourceLoaded = false;

    function loadSource() {
        if (sourceLoaded || !source) {
            return Promise.resolve();
        }
        sourceLoaded = true;
        if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = source;
            return Promise.resolve();
        }
        if (Hls && Hls.isSupported()) {
            hlsInstance = new Hls({
                enableWorker: true,
                lowLatencyMode: false,
                backBufferLength: 90
            });
            hlsInstance.loadSource(source);
            hlsInstance.attachMedia(video);
            return Promise.resolve();
        }
        video.src = source;
        return Promise.resolve();
    }

    function startPlayback() {
        loadSource().then(function () {
            playButton.classList.add('is-hidden');
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') {
                playPromise.catch(function () {
                    playButton.classList.remove('is-hidden');
                });
            }
        });
    }

    playButton.addEventListener('click', startPlayback);
    video.addEventListener('play', function () {
        playButton.classList.add('is-hidden');
    });
    video.addEventListener('pause', function () {
        if (!video.ended) {
            playButton.classList.remove('is-hidden');
        }
    });
    window.addEventListener('beforeunload', function () {
        if (hlsInstance) {
            hlsInstance.destroy();
        }
    });
});
