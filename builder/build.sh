# Build script for Linux systems using Bash.
cp "../src" "out" -r
tsc
python removeTsFiles.py
uglifyjs-folder "out/BP/scripts" --output "out/BP/scripts" --each --extension ".js"
