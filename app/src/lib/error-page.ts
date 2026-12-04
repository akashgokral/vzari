export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Something went wrong | VZARI Sarees</title>
  <meta name="robots" content="noindex">
  <style>
    body{margin:0;background:#f7f4ed;color:#26231f;font:16px/1.6 system-ui,sans-serif;display:grid;min-height:100vh;place-items:center}
    main{max-width:38rem;padding:2rem}h1{font:clamp(2.5rem,8vw,5rem)/1.05 Georgia,serif;font-weight:400}a{color:inherit;text-underline-offset:.25em}
  </style>
</head>
<body><main><p>VZARI SAREES</p><h1>We’ll be back shortly.</h1><p>Something interrupted this page. Please try again in a moment.</p><a href="/">Return to VZARI</a></main></body>
</html>`;
}
