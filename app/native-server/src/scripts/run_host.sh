#!/bin/sh
set -eu
host_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd -P)
# Fork: MControlProgram gives each browser profile its own home (one host per home).
export BROWSERPAW_HOME="${BROWSERPAW_PROFILE_HOME:-$(dirname -- "$host_dir")}"
IFS= read -r node_path < "$host_dir/node_path.txt" || [ -n "$node_path" ]
# Fork: the recorded Node may be gone after an upgrade.
for candidate in "$node_path" /opt/homebrew/bin/node /usr/local/bin/node /usr/bin/node; do
  if [ -x "$candidate" ]; then node_path=$candidate; break; fi
done
exec "$node_path" "$host_dir/host.cjs" "$@"
