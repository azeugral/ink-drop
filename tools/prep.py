"""Imagens do site da Ink Drop a partir de _ref/ig (python site/tools/prep.py [chaves])."""
import json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageOps
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REF = os.path.join(RAIZ, "_ref"); SITE = os.path.join(RAIZ, "site"); sys.path.insert(0, REF)
from obras import OBRAS, HERO, EQUIPE, PREMIOS, EXTRA, ART, PIER
ESR = os.path.expanduser("~/Documents/L R G Z/Ferramentas/ferramentas/realesrgan")
UP = os.path.join(REF, "tmp", "up"); os.makedirs(UP, exist_ok=True)
DADOS = {p["n"]: p for p in json.load(open(os.path.join(REF, "ig", "dados.json"), encoding="utf-8"))}
# ajustes: (centro x, centro y, escala) em fração da imagem
AJ = {}
try:
    from obras import AJ as _AJ; AJ.update(_AJ)
except ImportError:
    pass

def out(p):
    p = os.path.join(SITE, p); os.makedirs(os.path.dirname(p), exist_ok=True); return p

def arquivo(k):
    n, _, s = k.partition("_"); p = DADOS[n]
    nome = f"{n}_{p['code']}" + (f"_{s or 1}" if len(p["slides"]) > 1 else "") + ".jpg"
    return os.path.join(REF, "ig", "posts", nome)

def fonte(k):
    src = arquivo(k); im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if im.width >= 1080: return im
    o = os.path.join(UP, k + ".png")
    if not os.path.exists(o):
        subprocess.run([os.path.join(ESR, "realesrgan-ncnn-vulkan.exe"), "-i", src, "-o", o, "-n", "realesrgan-x4plus", "-m", os.path.join(ESR, "models")], capture_output=True)
    up = Image.open(o).convert("RGB")
    return up.resize((1440, round(up.height * 1440 / up.width)), Image.LANCZOS)

def corta_preto(im):
    a = np.asarray(im.convert("L")); linhas = np.where(a.mean(1) > 18)[0]
    return im.crop((0, int(linhas[0]), im.width, int(linhas[-1]) + 1)) if len(linhas) else im

def recorta(k, prop=1.25):
    im = corta_preto(fonte(k)); W, H = im.size
    cx, cy, s = AJ.get(k, (.5, .5, 1.0))
    w = min(W, H / prop) * s; h = w * prop
    x0 = min(max(cx * W - w / 2, 0), W - w); y0 = min(max(cy * H - h / 2, 0), H - h)
    return im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h)))

def salva(im, path, w, q=82):
    if im.width != w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(path, "WEBP", quality=q, method=6)

def nome(k): return "p" + k.replace("_", "s")

if __name__ == "__main__":
    so = sys.argv[1:]; dados = []
    for k, a, t in OBRAS:
        if not so or k in so:
            im = recorta(k); salva(im, out(f"img/p/{nome(k)}.webp"), 720, 80); salva(im, out(f"img/g/{nome(k)}.webp"), min(im.width, 1200), 84)
        dados.append({"c": nome(k), "a": a, "t": t})
    for k in HERO + PREMIOS:
        if not so or k in so: im = recorta(k); salva(im, out(f"img/h/{nome(k)}.webp"), min(1200, im.width), 84)
    for a, k in EQUIPE.items():
        if not so or k in so: im = recorta(k); salva(im, out(f"img/e/{a}.webp"), 720, 82)
    for k, t in PIER:
        if not so or k in so:
            im = recorta(k); salva(im, out(f"img/p/{nome(k)}.webp"), 720, 80); salva(im, out(f"img/g/{nome(k)}.webp"), min(im.width, 1200), 84)
    for k in EXTRA:
        if not so or k in so: im = recorta(k); salva(im, out(f"img/x/{nome(k)}.webp"), 960, 84)
    art = {a: {"n": v[0], "nc": v[1], "e": v[2], "ig": v[3], "wa": v[4]} for a, v in ART.items()}
    with open(out("js/obras.js"), "w", encoding="utf8") as fh:
        fh.write("window.OBRAS=" + json.dumps(dados, ensure_ascii=False) + ";\nwindow.PIER=" + json.dumps([{"c": nome(k), "a": "ali", "t": t} for k, t in PIER], ensure_ascii=False) + ";\nwindow.ART=" + json.dumps(art, ensure_ascii=False) + ";\n")
    print("ok", len(dados))
