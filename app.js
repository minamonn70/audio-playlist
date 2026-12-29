const playlist = document.getElementById('playlist');

function escapeHtml(value) {
    const element = document.createElement('span');
    element.textContent = String(value);
    return element.innerHTML;
}

async function loadTracks() {
    try {
        const response = await fetch('data/tracks.json');
        if (!response.ok) {
            throw new Error(`Could not load tracks (${response.status})`);
        }

        const tracks = await response.json();
        if (!Array.isArray(tracks) || tracks.length === 0) {
            playlist.innerHTML = '<p class="empty-state">No tracks yet. Add audio files and entries to <code>data/tracks.json</code>.</p>';
            return;
        }

        playlist.innerHTML = tracks.map((track) => {
            const file = typeof track.file === 'string' ? track.file : '';
            const safeFile = file.split('/').pop();
            const name = escapeHtml(track.name || 'Untitled');
            const artist = escapeHtml(track.artist || 'Unknown artist');

            return `<article class="track">
                <div class="track-info">
                    <span class="track-name">${name}</span>
                    <span class="track-artist">${artist}</span>
                </div>
                <audio controls preload="metadata" src="audio/${encodeURIComponent(safeFile)}"></audio>
                <a class="download-link" href="download.php?file=${encodeURIComponent(safeFile)}" download aria-label="Download ${name}">
                    Download
                </a>
            </article>`;
        }).join('');
    } catch (error) {
        playlist.innerHTML = `<p class="empty-state">Unable to load the playlist: ${escapeHtml(error.message)}</p>`;
    }
}

loadTracks();
