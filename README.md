<p align="center">
  <img src="images/logo.png" width="96" alt="SM HUB logo">
</p>

<h1 align="center">SM HUB</h1>

<p align="center">
  Music and movies in one free Android app.<br>
  Live music charts, playlists, movies, series, trailers and offline downloads.
</p>

<p align="center">
  <a href="https://medelbou3.github.io/SM-music-movie-android-app/"><b>Download the APK</b></a> ·
  <a href="https://github.com/MEDELBOU3/SM-music-movie-android-app/issues">Report a problem</a> ·
  <a href="https://medelbou3.github.io/SM-music-movie-android-app/privacy.html">Privacy policy</a> · <a href="https://medelbou3.github.io/SM-music-movie-android-app/docs.html">App guide</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Android-7.0%2B-3DDC84?logo=android&logoColor=white" alt="Android 7.0+">
  <img src="https://img.shields.io/badge/Kotlin-Jetpack%20Compose-7F52FF?logo=kotlin&logoColor=white" alt="Kotlin and Jetpack Compose">
  <img src="https://img.shields.io/badge/Media3-ExoPlayer-F94C01" alt="Media3 ExoPlayer">
  <img src="https://img.shields.io/badge/Firebase-Auth%20%26%20Sync-FFCA28?logo=firebase&logoColor=black" alt="Firebase">
</p>

---

## Features

- **Music mode:** YouTube Music charts, trending tracks, genres, search, liked songs, playlists and background playback with queue controls.
- **Cinema mode:** movies, series, episode lists, trailers and catalogs from Netflix, Prime Video, Disney+, HBO, Apple TV+ and Crunchyroll.
- **Offline library:** save supported content and keep watching without a connection.
- **Cloud sync:** sign in once and your profile, favorites and playlists follow you across devices.
- **Native:** built with Kotlin and Jetpack Compose, playback by Media3 ExoPlayer.

## Screenshots

### Music mode

<table>
<tr><td align="center"><img src="images/music-mode-ui/discover-music-page.png" width="180" alt="Discover"><br><sub>Discover</sub></td><td align="center"><img src="images/music-mode-ui/music-player.png" width="180" alt="Player"><br><sub>Player</sub></td><td align="center"><img src="images/music-mode-ui/search-music-page.png" width="180" alt="Search"><br><sub>Search</sub></td><td align="center"><img src="images/music-mode-ui/likede-music-page.png" width="180" alt="Liked songs"><br><sub>Liked songs</sub></td><td align="center"><img src="images/music-mode-ui/profile-page.png" width="180" alt="Profile"><br><sub>Profile</sub></td></tr>
</table>

### Cinema mode

<table>
<tr><td align="center"><img src="images/movie-mode-ui/home.png" width="180" alt="Home"><br><sub>Home</sub></td><td align="center"><img src="images/movie-mode-ui/explore-movies.png" width="180" alt="Explore"><br><sub>Explore</sub></td><td align="center"><img src="images/movie-mode-ui/details-movie-view.png" width="180" alt="Details"><br><sub>Details</sub></td><td align="center"><img src="images/movie-mode-ui/movies-player.png" width="180" alt="Player"><br><sub>Player</sub></td><td align="center"><img src="images/movie-mode-ui/episodes.png" width="180" alt="Episodes"><br><sub>Episodes</sub></td></tr>
<tr><td align="center"><img src="images/movie-mode-ui/saved.png" width="180" alt="Saved"><br><sub>Saved</sub></td><td align="center"><img src="images/movie-mode-ui/netflix-network.png" width="180" alt="Netflix"><br><sub>Netflix</sub></td><td align="center"><img src="images/movie-mode-ui/amazon-prime-net.png" width="180" alt="Prime Video"><br><sub>Prime Video</sub></td><td align="center"><img src="images/movie-mode-ui/disneyplus-net.png" width="180" alt="Disney+"><br><sub>Disney+</sub></td><td align="center"><img src="images/movie-mode-ui/hbo-net.png" width="180" alt="HBO"><br><sub>HBO</sub></td></tr>
<tr><td align="center"><img src="images/movie-mode-ui/appleTvplus-net.png" width="180" alt="Apple TV+"><br><sub>Apple TV+</sub></td><td align="center"><img src="images/movie-mode-ui/crunchyrool-net.png" width="180" alt="Crunchyroll"><br><sub>Crunchyroll</sub></td><td align="center"><img src="images/movie-mode-ui/settings-movies-mode.png" width="180" alt="Settings"><br><sub>Settings</sub></td></tr>
</table>

## Install

1. Download the latest APK from the [official SM HUB website](https://medelbou3.github.io/SM-music-movie-android-app/).
2. When Android asks, allow installs from your browser (**Settings > Allow from this source**).
3. Open the file and tap **Install**.
4. Open SM HUB, create an account to sync your data, and start listening.

To update, install the newest APK over the old one. Your data stays. SM HUB is shared directly as an APK, so compare the SHA-256 checksum on the release page with your file.

## Music not loading? Add your YouTube API key

Music mode gets its charts, search results and tracks from the **YouTube Data API v3**. By default the app uses a built-in project key, which is shared by every user and has a daily quota. If that quota runs out, music screens come up empty until it resets.

To make music load reliably, add **your own free key**:

<p align="center">
  <img src="images/put-api-for-loading-data.jpeg" width="300" alt="YouTube Data API v3 Key dialog in the Profile tab">
</p>

1. Open the **Profile** tab.
2. Tap the **key icon** in the top right.
3. Paste your key into the **YouTube Data API v3 Key** field.
4. Tap **Save & Reload**.

Leave the field blank to go back to the built-in key.

### Get a key (free)

1. Go to the [Google Cloud Console](https://console.cloud.google.com/) and create a project.
2. Open **APIs & Services > Library**, search for **YouTube Data API v3** and click **Enable**.
3. Open **APIs & Services > Credentials**, click **Create credentials > API key** and copy it.
4. Recommended: edit the key and restrict it to **YouTube Data API v3** (and to your Android app if you like).

Google gives each project a free daily quota, 10,000 units by default. Searches cost more units than simple list requests, so heavy searching can still use it up. Check your usage in the Cloud Console.

> **Keep your key private.** Never post a screenshot with the key visible, and never commit it to a repository. If a key leaks, delete it in the Cloud Console and create a new one.

## App documentation

The public repository hosts the website and signed APK releases. See the [app guide](https://medelbou3.github.io/SM-music-movie-android-app/docs.html) for installation, playback, subtitles, sync, and troubleshooting.

## Tech stack

Kotlin, Jetpack Compose, Media3 ExoPlayer, Firebase Authentication and sync, YouTube Data API v3, TMDB for movie and series data.

## Privacy

Account data is handled by Google Firebase, and offline content stays on your phone. Read the full [privacy policy](https://medelbou3.github.io/SM-music-movie-android-app/privacy.html).

## Disclaimer

SM HUB is an independent project. It is not affiliated with or endorsed by YouTube, Google, TMDB, Netflix, Amazon, Disney, HBO, Apple or Crunchyroll. All trademarks belong to their owners.

## Author

Made by [Mohamed El-bouanani (MEDELBOU3)](https://github.com/MEDELBOU3). Portfolio: [https://medelbou3.github.io/My-portfolio/]((https://medelbou3.github.io/My-portfolio/))
