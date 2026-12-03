// Entry point. The page itself is static HTML; Vite bundles and hashes the
// stylesheets from these imports, and injects the <link> into the built <head>
// so there is no flash of unstyled content in production. The font files
// themselves are preloaded in index.html so their download starts at parse
// time, before this CSS applies.
import './fonts.css'
import './style.css'
