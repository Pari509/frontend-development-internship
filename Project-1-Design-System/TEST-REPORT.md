# Test report

Automated test suite: `npm test` (Vitest + React Testing Library).

Included checks:
- Button click callback
- Input label association
- Closed dialog visibility
- Progressbar ARIA value
- Tab switching
- Table cell rendering

**Execution status:** Tests are provided and ready to run after `npm install`. No test execution is claimed in this deliverable because dependencies have not been installed in this environment. Add `@axe-core/react` or `axe-core` and run manual NVDA/VoiceOver checks before production release. Configure Chromatic with a project token to enable hosted visual regression snapshots.
