# Собирает офлайн-версию игры в один HTML-файл (для предпросмотра без сервера)
import pathlib
p=pathlib.Path(__file__).resolve().parent.parent/'public'
h=(p/'index.html').read_text()
h=h.replace('<script src="shared.js"></script>','<script>\n'+(p/'shared.js').read_text()+'\n</script>')
h=h.replace('<script src="client.js"></script>','<script>\n'+(p/'client.js').read_text()+'\n</script>')
out=pathlib.Path(__file__).resolve().parent.parent/'dist'/'offline.html';out.parent.mkdir(exist_ok=True);out.write_text(h);print(out)
import shutil
d=out.parent/'cards'
if d.exists():shutil.rmtree(d)
shutil.copytree(p/'cards',d)
