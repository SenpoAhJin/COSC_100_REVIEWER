# COSC 100 Study Lab — Project Report

## Project goal and user requests

The user provided two COSC 100 reviewer PDFs and asked for a complete study system that would teach important concepts, identify weak points, quiz the learner, explain mistakes, and keep testing until they could answer without help. They requested that it work offline with the same output and that all project files be pushed to the GitHub repository [SenpoAhJin/COSC_100_REVIEWER](https://github.com/SenpoAhJin/COSC_100_REVIEWER).

The user subsequently requested a test link, publication as a live website, and offline access by opening the link on a phone. After several rounds of troubleshooting, the user confirmed: **“its now working.”** Finally, the user requested this Markdown report of their instructions and the overall work.

### User requests and feedback in sequence

1. “these sources are my reviewer for this subject. Turn them into a complete study system guide: teach the important concepts, find my weak points, quiz me, explain my mistakes and keep testing me until I can answer without help. make sure that I can open it even offline and still get the same output.” The user also requested that everything be pushed to the linked GitHub repository.
2. “put the link so that I can test”
3. “publish it as live website”
4. “will it work even offline?”
5. “I want to make sure that it will work offline, and just the link on my phone and fully working even offline by just clicking the link”
6. “still not offline” with screenshots showing the site checking offline availability and a browser network error.
7. “its still not working offline, when I tested on mobile” with a screenshot showing the offline-ready status on a computer.
8. The user clarified that their phone is Android, that it showed “Ready for offline use,” and that they opened the link in the same browser.
9. “This iamge appears” with an Android Chrome screenshot showing the offline dinosaur and `ERR_INTERNET_DISCONNECTED`.
10. “its now working. create a md file of everything what I've said, and our overall report how we did the site”

## Sources and scope

- `COSC-100-MODULE-FINAL-.docx.pdf`: a text-readable COSC 100 module. Its content was extracted and used as the basis for the lessons and question bank.
- `COSC 100 MODULE 2025-2026.pdf`: an image-based PDF. Its text could not be reliably extracted with the tools available during the project, so its contents were not incorporated into the lessons. It remains included as an offline reference.

The readable module covers automata, formal languages, regular expressions, deterministic and nondeterministic finite automata, conversion from NFA to DFA, properties of regular languages, and context-free grammars. The site also includes applications and an introductory discussion of computational limits. The image-based module may contain additional material, so the guide should not be assumed to cover all of its contents.

## What was built

The study lab is a static website with no runtime server, account, external JavaScript library, or online AI service. It contains:

- **Dashboard:** a topic map, local progress, links to diagnostic and weak-topic practice, and an offline setup status.
- **Lessons:** concise explanations, examples, and prompts for independent practice.
- **Practice room:** a diagnostic across topics, mixed practice, topic-specific practice, and a mode that prioritizes weaker topics.
- **Feedback:** the correct answer and a prepared explanation after each question, plus a topic streak.
- **Progress tracking:** attempts, correct answers, and consecutive correct answers saved using browser local storage on the current device.
- **Source library:** links to both included PDFs and instructions for offline use.

A streak of three correct answers is a practice target, not proof of mastery. The question bank is finite, so repeated answers can become recognizable. The explanations are prepared in advance; the site does not grade free-form work or guarantee that a learner can answer independently. Users should also explain reasoning aloud and solve new examples on paper.

## How it works

- `index.html` contains the page structure and navigation.
- `assets/style.css` provides the responsive visual design.
- `assets/data.js` contains the lessons and question bank.
- `assets/app.js` controls navigation, practice rounds, answer feedback, progress, and offline setup status.
- `service-worker.js` caches the site files and the two PDFs so the site can load after its first online visit.
- `manifest.webmanifest` and `icon.svg` provide an installable home-screen experience in compatible browsers.
- The original PDFs are stored in the repository beside the application.

The site can also be used by downloading the complete repository and opening `index.html` locally. Files must remain together. Local-file storage support can vary by browser.

## Publication and offline troubleshooting

The project was committed and pushed to the `main` branch. GitHub Pages serves it at:

**[https://senpoahjin.github.io/COSC_100_REVIEWER/](https://senpoahjin.github.io/COSC_100_REVIEWER/)**

The first published version was a static site but did not have a service worker. Offline support was then added to cache the application files and PDFs during an online visit. Setup was changed to show a ready message only after the files were checked and to provide a retry option when setup failed or timed out. Asset versioning was also added to help browsers load updated scripts.

The user initially encountered offline failures, including a setup message that remained on “Checking offline availability” and a subsequent Android Chrome `ERR_INTERNET_DISCONNECTED` screen. The site was tested in a desktop Chromium browser and in a Chromium browser emulating a mobile device: after online preparation, an offline reload or new tab loaded the site and quiz feedback worked; a cached PDF also returned successfully in the desktop test. These tests did not reproduce or prove the cause of the user's phone-specific failure.

The user was advised to open the exact HTTPS URL online, wait for the ready status on the phone itself, and use Chrome's **Add to Home screen** or **Install app** option before testing in airplane mode. The user later reported that it was working. The conversation does not establish precisely which step resolved the phone's failure, and no direct inspection of the phone was performed.

## Using the site offline

1. On each device, open the live link while connected to the internet in the browser you intend to use.
2. Keep the page open until it says **“Ready for offline use.”** Both PDFs are included in the initial download.
3. Bookmark the exact URL or add the site to the home screen. On Android, the Chrome menu may offer **Add to Home screen** or **Install app**.
4. Test it by enabling airplane mode and opening the saved page or home-screen icon.

Offline files and progress belong to the browser and device used for setup. Clearing browser data, browser storage eviction, private browsing, or a different browser/profile can remove or isolate them. Revisit the site online if the offline files are no longer available. A first-time visit requires internet access.

## Project outcome and remaining limitations

- The site is published on GitHub Pages and its files are in the GitHub repository.
- The user confirmed that offline access was working after troubleshooting.
- The study guide is based on the text-readable source; the scanned PDF remains available but was not fully analyzed.
- The question bank and prepared explanations support repeated practice but cannot independently verify mastery.
- Browser-stored progress is local to the device and may be erased with browser data; it is not synchronized between devices.
