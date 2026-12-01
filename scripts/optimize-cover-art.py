from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent.parent
for path in (root/'src/covers').glob('*-share.png'):
    if path.name=='katovia-games-share.png':continue
    image=Image.open(path).convert('RGB')
    for width in [320,640]:
        image.resize((width,width*9//16),Image.Resampling.LANCZOS).save(path.with_name(path.name.replace('-share.png',f'-{width}.webp')),'WEBP',quality=86,method=6)
print('Cover variants optimized from first-party SVG renders.')
