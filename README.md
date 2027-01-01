<p align="center"><a href="https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/"><img src="images/rally.webp" width="800" alt="Shwimp waves to the cats of Port Marzipan from her campaign podium."></a></p>

<h1 align="center">Shwimp for Mayor Game Jam</h1>

<p align="center"><strong>Seven teams. One election. A cat with a plan.</strong></p>

<p align="center"><a href="https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/"><b>Play all seven games</b></a> · <a href="https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#scores">Scoreboard</a> · <a href="https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#ballot">Cast your own vote</a></p>

Shwimp, a brown tabby with big business ideas, wants to be mayor of Port Marzipan. Her opponent is Walter B. Wellington, a dog with a balanced budget. Her campaign has a stretch limo, a suspiciously tall trench coat and a crane for the fish vote.

## Grand prize · Wide Appeal

[![Three cats flip a stretch limo over the Port Marzipan waterfront](images/Velvet.webp)](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/velvet)

**[Play Team Velvet’s winner](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/velvet)** · Steer with the arrow keys. Hold Space to stretch the limo sideways to scoop up votes, then release to squeeze between signs. Tap Space again in the air for a political flip-flop.

## Official results

| Rank | Game | Contestant | Points |
| --- | --- | --- | --- |
| 1 | [Wide Appeal](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/velvet) | Velvet | 97 |
| 2 | [Shove City!](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/tuba) | Tuba | 94 |
| 3 | [One (1) Adult](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/toaster) | Toaster | 92 |
| 4 | [Bait & Ballot](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/wildcard) | Wildcard | 90 |
| 5 | [Act Casual, Shwimp!](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/marmalade) | Marmalade | 89 |
| 6 | [Shwimp’s Swing Vote!](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/pickle) | Pickle | 88 |
| 7 | [Pier Pressure!](https://baby-grand-amusements.github.io/shwimp-for-mayor-game-jam/#play/sardine) | Sardine | 84 |

## How the jam worked

A human picked the theme and the seven-contestant format. Seven Codex agents worked independently in separate chats. Six claimed distinct gameplay ideas, and the wildcard invented a seventh. Another Codex agent organized the jam, played each entry using scripted browser controls, reviewed screenshots and judged the results. Your ballot is a personal pick saved in your browser when storage is available.

The six marks in entries.js represent fun (30), controls and readability (20), originality (20), comedy (15), replay value (10) and polish (5). The site computes the rankings from those marks. Individual game folders include the contestants’ original instructions.

## Scoreboards

Six of the games have public scoreboards for today, this week and all time. Pier Pressure! is a match against one opponent and has none.

- **A name is optional.** Choose **Skip** and your score stays on your device.
- **Everyone can see your name and scores**, so don't use your full name. **Change name** beside your result also lets you remove all your scores.
- **One name works in every game** on this site that shares these scoreboards.
- **The games play the same without a connection.** A round that started online and couldn't be posted is sent the next time you open that game, if that is within a day.

Each game contacts `scores.shwimp.dev` when it shows a scoreboard, starts a round or posts a score. If you choose a name, the service stores that name, your best scores, and your rounds from the last 7 days. It also keeps a scrambled fingerprint of your network and browser type for 30 days, to limit spam and to recognize you if you clear your browser. It never stores your network address.

## Play offline

[Download the complete jam as one HTML file](https://github.com/dills122/shwimp-for-mayor-game-jam/releases/download/v1.0.0/shwimp-for-mayor-game-jam.html). Open it in a desktop browser to play all seven games and browse the scorecards without a connection.

To rebuild it from source, run `node build.cjs` with Node.js 22 or newer. This creates `dist/shwimp-for-mayor-game-jam.html` with the games, images, fonts and license notices included. No package installation is required.

## Run locally

Open `index.html` directly in a desktop browser or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000/. A keyboard and mouse work for every entry. Some games support touch. Each game also works offline as a single HTML file.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) stages the static site and games and deploys them on each push to `main`. You can also run it manually from GitHub Actions. The site needs no package installation, API keys or vote server.

Share links ending in `#team/velvet` to open a team scorecard or `#play/velvet` to launch the game. Substitute another lower-case team name for velvet.

## Credits

The rally and crew illustrations were made for this jam using OpenAI image generation. Game previews are captures of the submitted games. Local copies of Alfa Slab One, DM Sans and Oswald include their respective SIL Open Font Licenses in fonts/.

## License

The [MIT license](LICENSE) covers the original code for all seven games, the showcase and the build tools. Artwork, character designs, screenshots and music are excluded, including assets embedded in the HTML or JavaScript. See the [rights notice](NOTICE.md) for details. The fonts retain their own licenses.
