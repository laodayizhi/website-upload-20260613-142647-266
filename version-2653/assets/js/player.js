(function () {
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-player]'));

  panels.forEach(function (panel) {
    var video = panel.querySelector('video');
    var playButton = panel.querySelector('[data-play]');
    var stream = panel.getAttribute('data-stream');
    var started = false;
    var hls = null;

    if (!video || !stream || !playButton) {
      return;
    }

    var bindStream = function () {
      if (started) {
        return;
      }

      started = true;
      panel.classList.add('is-playing');

      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = stream;
        return;
      }

      if (window.Hls && window.Hls.isSupported()) {
        hls = new window.Hls({
          maxBufferLength: 32,
          backBufferLength: 30
        });
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MEDIA_ATTACHED, function () {
          hls.loadSource(stream);
        });
        return;
      }

      video.src = stream;
    };

    var startPlayback = function () {
      bindStream();
      var playback = video.play();

      if (playback && typeof playback.catch === 'function') {
        playback.catch(function () {});
      }
    };

    playButton.addEventListener('click', startPlayback);

    video.addEventListener('click', function () {
      if (video.paused) {
        startPlayback();
      }
    });

    video.addEventListener('play', function () {
      panel.classList.add('is-playing');
    });
  });
}());
