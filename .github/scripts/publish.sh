#!/usr/bin/env bash
#
# Usage: publish.sh <package-dir> <dist-tag>
#
# Packs the (already built) package once and publishes that tarball to both
# public npm and Agora. Consumer lockfiles pin the npmjs integrity hash, so
# both registries must receive the exact same bytes. A registry that already
# has the version is skipped, so re-running after a partial failure is safe.
#
# When npm already has the version but Agora doesn't, a rebuild can't be
# published to Agora because its tarball bytes differ from npm's. Instead,
# npm's tarball is published to Agora, but only if its files match this
# build. That keeps a tampered npm tarball out of Agora.

set -euo pipefail

package_dir="$1"
dist_tag="$2"
npmjs_registry="${NPMJS_REGISTRY:-https://registry.npmjs.org/}"
agora_registry="${AGORA_REGISTRY:-https://agora.dequecloud.com/artifactory/api/npm/walnut/}"
: "${AGORA_TOKEN:?AGORA_TOKEN must be set}"

cd "$package_dir"
name="$(node -p "require('./package.json').name")"
version="$(node -p "require('./package.json').version")"

work_dir="$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/publish.XXXXXX")"
trap 'rm -rf "$work_dir"' EXIT

tarball="$(pnpm pack --pack-destination "$work_dir" --json | jq -r .filename)"

# Keep the Agora publish token out of the job-wide npm/pnpm config: it lives
# in a throwaway userconfig passed only to the Agora commands below.
agora_npmrc="$work_dir/agora.npmrc"
printf '//%s:_authToken=%s\n' "${agora_registry#*://}" "$AGORA_TOKEN" > "$agora_npmrc"

# npm view exits E404 when the package or the version doesn't exist. Anything
# else (auth, network) is a real failure and must not be mistaken for "not
# published".
is_published() {
  local out
  if out="$(npm view "$name@$version" version "$@" 2>&1)"; then
    [[ "$out" == "$version" ]]
  elif grep -q E404 <<<"$out"; then
    return 1
  else
    echo "$out" >&2
    exit 1
  fi
}

agora_tarball="$tarball"

if is_published --registry "$npmjs_registry"; then
  echo "$name@$version is already on $npmjs_registry, skipping"
  npm_already_published=true
else
  pnpm publish "$tarball" --registry "$npmjs_registry" --tag "$dist_tag" --access public --no-git-checks
  npm_already_published=false
fi

# Fetch npm's tarball and fail unless its files match the local build.
use_verified_npm_tarball() {
  local npm_dir="$work_dir/npmjs"
  mkdir -p "$npm_dir" "$work_dir/local-files" "$work_dir/npmjs-files"
  local npm_tarball
  npm_tarball="$npm_dir/$(npm pack "$name@$version" --registry "$npmjs_registry" --pack-destination "$npm_dir" --json | jq -r '.[0].filename')"
  tar -xzf "$tarball" -C "$work_dir/local-files"
  tar -xzf "$npm_tarball" -C "$work_dir/npmjs-files"
  if ! diff -r "$work_dir/local-files" "$work_dir/npmjs-files"; then
    echo "$name@$version on $npmjs_registry does not match this build, not publishing it to $agora_registry" >&2
    exit 1
  fi
  agora_tarball="$npm_tarball"
}

if is_published --registry "$agora_registry" --userconfig "$agora_npmrc"; then
  echo "$name@$version is already on $agora_registry, skipping"
else
  if [[ "$npm_already_published" == true ]]; then
    use_verified_npm_tarball
  fi
  npm publish "$agora_tarball" --registry "$agora_registry" --userconfig "$agora_npmrc" --tag "$dist_tag"
fi
