#!/bin/sh
set -eu
if [ "$#" -ne 1 ]; then
  echo 'Usage: sh tools/package.sh /absolute/path/ibmty.tar.gz' >&2
  exit 1
fi
case "$1" in /*) ;; *) echo 'Use an absolute output path.' >&2; exit 1 ;; esac
if [ -e "$1" ]; then echo 'Output already exists; choose a new path.' >&2; exit 1; fi
cd "$(dirname "$0")/.."
node tools/verify.mjs
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
node tools/social-pages.mjs "$stage"
COPYFILE_DISABLE=1 tar --exclude='.DS_Store' --exclude='.gitkeep' --exclude='bootstrap.min.css' -czf "$1" \
  .htaccess favicon.ico index.html pages app assets sw.js service-worker manifest.webmanifest robots.txt sitemap.xml \
  vendor THIRD_PARTY_NOTICES.md -C "$stage" social
