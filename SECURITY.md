# Security Policy

## Supported Versions

Security fixes are released for the latest published version of each package in this repository (`react-scan`, `@react-scan/vite-plugin-react-scan`) and the React Scan browser extension. Please upgrade to the latest version before reporting.

## Reporting a Vulnerability

Please do not report security vulnerabilities through public GitHub issues, discussions, or pull requests.

Instead, email **aiden@million.dev** with:

- A description of the vulnerability and its impact
- The affected package(s) and version(s)
- Steps to reproduce, or a proof of concept
- Any suggested fix, if you have one

You should receive an acknowledgement within 72 hours. We'll keep you updated as we investigate and work on a fix, and will credit you in the release notes unless you'd prefer to remain anonymous.

## Scope

React Scan is a development tool. By default it does not run in production builds; issues that only occur when it is enabled in production (for example with `dangerouslyForceRunInProduction`) are generally out of scope, as are issues that depend on an already-compromised machine.

In scope:

- Code execution, XSS, or data exfiltration through the `react-scan` runtime, the Vite plugin, or the browser extension
- The browser extension exposing page data or extension privileges to other sites
- Supply chain issues affecting published packages or release workflows
