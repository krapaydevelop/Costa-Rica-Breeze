# SEO Setup Guide

## Required from owner
- NEXT_PUBLIC_GA_ID: Google Analytics 4 measurement ID
- NEXT_PUBLIC_GTM_ID: Google Tag Manager container ID
- NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: Google Search Console verification meta tag

## How to configure
1. Copy .env.example to .env.local
2. Fill in the values above
3. Restart the dev server

## What happens if absent
- Tracking silently disabled (no error to visitor)
- No meta tag emitted
- No scripts loaded

## Staging
Set NEXT_PUBLIC_SITE_URL to a staging URL (contains netlify.app or localhost) to enable noindex on all routes.
EOF
echo "done"