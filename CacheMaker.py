import os
from datetime import datetime

# Configuration
EXCLUDED_DIRS = {'.venv', '.git', 'noneed'}
EXCLUDED_EXTENSIONS = {
    '.bat', '.txt', '.exe', '.mp4', '.py', '.bak', '.zip',
    '.mp3', '.sh', '.h', '.c', '.o', '.ld', '.md', '.d', '.LICENSE'
}
EXCLUDED_FILES = {
    '.gitignore', '.keepgithub', 'COPYING', 'LICENSE', 'MAKEFILE',
    'Makefile', 'README.md', '.dockerignore', 'dockerfile', '.gitinclude'
}
OUTPUT_FILE = 'css.cache'


def create_manifest():
    root_dir = os.path.dirname(os.path.abspath(__file__))
    manifest_path = os.path.join(root_dir, OUTPUT_FILE)
    cached_entries = []

    # Walk through all files
    for dirpath, dirnames, filenames in os.walk(root_dir):
        # Remove excluded directories (modifies the dirnames list in-place)
        dirnames[:] = sorted([d for d in dirnames if d not in EXCLUDED_DIRS])
        for filename in sorted(filenames):
            filepath = os.path.join(dirpath, filename)
            relpath = os.path.relpath(filepath, root_dir)

            # Skip excluded files, extensions and the manifest file itself
            ext = os.path.splitext(filename)[1].lower()
            if (
                ext in EXCLUDED_EXTENSIONS
                or filename in EXCLUDED_FILES
                or filename == OUTPUT_FILE
            ):
                continue

            cached_entries.append(relpath.replace(os.sep, '/'))

    # Sort all relative paths alphabetically (case-insensitive)
    cached_entries.sort(key=lambda s: s.lower())

    with open(manifest_path, 'w', encoding='utf-8') as f:
        # Write header
        f.write("CACHE MANIFEST\n")
        f.write("# v1\n")
        f.write(f"# Generated on {datetime.now()}\n\n")
        f.write("CACHE:\n")
        for entry in cached_entries:
            f.write(f"{entry}\n")

        # Write network section
        f.write("\nNETWORK:\n")
        f.write("*\n")

    print(f"Successfully created {OUTPUT_FILE}")
    print(f"Excluded folders: {', '.join(EXCLUDED_DIRS)}")


if __name__ == "__main__":
    create_manifest()
