"""Package the complete source of the independently embedded AGPL companion.
Usage: python3 scripts/package_avatar.py /path/to/avatar-build/node_modules
"""
from pathlib import Path
import json
import shutil
import sys
import tarfile
import tempfile

modules = Path(sys.argv[1]).resolve()
root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory(prefix='portfolio-dot-source-') as temp:
    package = Path(temp) / 'dot'
    package.mkdir()
    for name in ['companion.js', 'kirby.avatar.json', 'index.html', 'package.json', 'LICENSE', 'NOTICE.md']:
        shutil.copy2(root / 'assets/avatar' / name, package / name)
    shutil.copytree(modules, package / 'node_modules', symlinks=True)
    lock = json.loads((modules.parent / 'package-lock.json').read_text())
    project = json.loads((package / 'package.json').read_text())
    lock['name'] = project['name']
    lock['packages'][''] = {key: project[key] for key in ['name', 'license', 'dependencies', 'devDependencies']}
    (package / 'package-lock.json').write_text(json.dumps(lock, indent=2) + '\n')
    for source_map in (modules / '@bible-strong').glob('*/dist/*.js.map'):
        mapping = json.loads(source_map.read_text())
        for path, source in zip(mapping['sources'], mapping['sourcesContent']):
            destination = package / 'upstream-source' / source_map.parent.parent.name / Path(path).name
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_text(source)
    shutil.copytree(root / 'assets/fonts', Path(temp) / 'fonts')
    with tarfile.open(root / 'assets/avatar/source.tar.gz', 'w:gz') as archive:
        archive.add(package, arcname='dot')
        archive.add(Path(temp) / 'fonts', arcname='fonts')
print('Wrote assets/avatar/source.tar.gz with integration, upstream sources, and dependencies.')
