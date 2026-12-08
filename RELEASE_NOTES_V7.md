# Virtual FMT Museum — V7.0

## Guest access facility
- Added a welcome/access screen on first visit with a clear **Continue as Guest** action.
- Guest users can enter without registration, credentials, or personal details.
- Added a persistent-in-tab guest session using `sessionStorage`; the welcome screen is not repeatedly shown during the same browser tab session when storage is available.
- Added a header access indicator and an access-details dialog explaining guest permissions and limitations.
- Clarified that student/faculty institutional sign-in is not enabled in this static release.

## Guest permissions and limitations
- Guest users can browse all currently public museum content, use formative quizzes and spotter assessments, and explore the virtual learning modules.
- Existing learning-progress functions remain browser-local; they do not synchronise to a college server or identify a user.
- Guest access is a client-side entry experience, **not authentication, authorization, or a secure access-control boundary**. It must not be used to protect confidential or restricted content.
- No patient identifiers or confidential medico-legal case data should be entered.

## Validation
- Run JavaScript syntax checks and HTML structural checks before deployment.
- Browser testing across desktop/mobile and private-browsing modes remains required.
- Institutional student/faculty accounts, central progress storage, role-based permissions and audit logs require a separately designed and security-reviewed backend.
