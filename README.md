# local-first, privacy-first software

**Payanam** — a life tracker: tasks, habits, time, journal and insights across the life dimensions you define. Everything stays on the device in an encrypted SQLCipher database. No account, no cloud, no telemetry.

- Android app is live — Kotlin + Compose, `app` / `core` / `desktop` modules in one codebase
- Desktop foundation built (Windows); optional end-to-end encrypted sync is planned, never required
- On F-Droid since v1.1.0 · 14 releases so far, moving dev → beta → stable · signed APK and Linux `.deb`
- Source: [Aravinth-Earth/Payanam](https://github.com/Aravinth-Earth/Payanam)

**How it gets built**

- CI on every push: quality checks (detekt, spotless), CodeQL, dependency review
- Triage, code review and release notes run through a set of always-on agents
- Every issue report gets a state label before it gets a fix
