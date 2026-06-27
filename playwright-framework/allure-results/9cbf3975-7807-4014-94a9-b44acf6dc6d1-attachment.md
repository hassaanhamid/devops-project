# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: navigation.spec.js >> Sidebar drawer opens and closes with the toggle button
- Location: tests\navigation.spec.js:95:1

# Error details

```
Error: page.goto: net::ERR_ABORTED at http://localhost:3000/signin
Call log:
  - navigating to "http://localhost:3000/signin", waiting until "load"

```

```
Error: page.screenshot: Target page, context or browser has been closed
```

```
Error: apiRequestContext._wrapApiCall: Target page, context or browser has been closed
```