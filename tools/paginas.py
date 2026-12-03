"""Páginas da equipe da Ink Drop (python site/tools/paginas.py [--sem-img]).
Lê _ref/equipe.py (curadoria) + _ref/obras.py (nomes e WhatsApp) e gera:
  img/a/<slug>/{r,s1,s2,s3}.webp, img/a/<slug>/p|g/NNN.webp, img/f/*.webp, js/equipe.js e <slug>.html
"""
import glob, html, json, os, sys
from PIL import Image, ImageOps
sys.stdout.reconfigure(encoding="utf-8")
RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
REF = os.path.join(RAIZ, "_ref"); SITE = os.path.join(RAIZ, "site"); sys.path.insert(0, REF)
from equipe import EQ, FAIXA
from obras import ART
SEM_IMG = "--sem-img" in sys.argv
FEM = {"nic", "ali"}
ORDEM = ["bot", "tch", "dub", "sor", "bru", "rik", "nic", "mat", "ali"]
FOCO = {("bot", "002"): (.5, .3)}  # ajustes finos (centro x, centro y)

def src(k, n): return glob.glob(os.path.join(REF, "artistas", EQ[k]["ig"], n + "_*.jpg"))[0]

def recorta(path, c=(.5, .5), prop=1.25):
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB"); W, H = im.size
    w = min(W, H / prop); h = w * prop
    x0 = min(max(c[0] * W - w / 2, 0), W - w); y0 = min(max(c[1] * H - h / 2, 0), H - h)
    return im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h)))

def salva(im, path, w, q=82):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if im.width != w: im = im.resize((w, round(w * 1.25)), Image.LANCZOS)
    im.save(path, "WEBP", quality=q, method=6)

def o(p): return os.path.join(SITE, p)
def e(s): return html.escape(s, quote=True)
def art_(k): return "a" if k in FEM else "o"   # artigo
def wa_fmt(n): return f"({n[2:4]}) {n[4:9]}-{n[9:]}" if n else ""

# ---------- imagens ----------
if not SEM_IMG:
    for k, v in EQ.items():
        s = v["slug"]
        salva(recorta(src(k, v["retrato"]), FOCO.get((k, v["retrato"]), v["rf"])), o(f"img/a/{s}/r.webp"), 900, 84)
        for n in dict.fromkeys(v["picks"] + [x[2] for x in v["serv"]]):
            im = recorta(src(k, n), FOCO.get((k, n), (.5, .5)))
            salva(im, o(f"img/a/{s}/p/{n}.webp"), 720, 80); salva(im, o(f"img/a/{s}/g/{n}.webp"), min(1024, im.width), 84)
    for k, n in FAIXA:
        salva(recorta(src(k, n)), o(f"img/f/{k}{n}.webp"), 400, 80)
    # peça do Matias no ciclo do hero
    salva(recorta(src("mat", "002")), o("img/h/mat002.webp"), 1024, 84)

# ---------- dados para o JS ----------
dados = {}
for k in ORDEM:
    v, a = EQ[k], ART[k]
    dados[k] = {"s": v["slug"], "n": a[0], "nc": a[1], "e": a[2], "ig": a[3], "wa": a[4], "f": k in FEM,
                "fotos": [n for n in v["picks"] if n not in [x[2] for x in v["serv"]]]}
with open(o("js/equipe.js"), "w", encoding="utf8") as fh:
    fh.write("window.EQ=" + json.dumps(dados, ensure_ascii=False) + ";\nwindow.FAIXA=" + json.dumps([[k, n] for k, n in FAIXA]) + ";\n")

# ---------- páginas ----------
TPL = open(os.path.join(SITE, "tools", "artista.tpl.html"), encoding="utf8").read()
for k in ORDEM:
    v, a = EQ[k], ART[k]; d = dados[k]; s = v["slug"]; n = a[0]; nc = a[1]; ar = art_(k)
    pier = k == "ali"
    txt = "".join(f"<p>{e(t)}</p>" for t in v["txt"])
    premio = f'<div class="premio"><b>{e(v["premio"][0])}</b><span>{e(v["premio"][1])}</span></div>' if v.get("premio") else ""
    agenda = wa_fmt(a[4]) if a[4] else "Pelo Direct do Instagram"
    factos = (f'<div><dt>{"Especialidade" if pier else "Estilo"}</dt><dd>{e(a[2])}</dd></div>'
              f'<div><dt>Instagram</dt><dd><a href="https://www.instagram.com/{a[3]}/" target="_blank" rel="noopener">@{e(a[3])}</a></dd></div>'
              + (f'<div><dt>Agenda</dt><dd><a href="https://bancadaink.com.br/t/matiasletters" target="_blank" rel="noopener">Agenda online</a></dd></div>' if k == "mat" else f'<div><dt>Agenda</dt><dd>{e(agenda)}</dd></div>'))
    serv = "".join(f'<figure class="sv rev"><div class="fr"><img src="img/a/{s}/p/{x[2]}.webp" alt="{e(x[0])}, {"piercing" if pier else "tatuagem"} de {e(n)} na Ink Drop" width="720" height="900"></div>'
                   f'<figcaption><h3>{e(x[0])}</h3><p>{e(x[1])}</p></figcaption></figure>' for x in v["serv"])
    extras = ('<ul class="servicos rev">' + "".join(f"<li>{e(x)}</li>" for x in v["extras"]) + "</ul>") if v.get("extras") else ""
    chips = "".join(f'<label><input type="radio" name="tema" value="{e(c)}"{" checked" if i == 0 else ""}><span>{e(c)}</span></label>' for i, c in enumerate(v["chips"]))
    outros = "".join(
        f'<article class="art rev"><a class="fr" href="{EQ[j]["slug"]}.html"><img src="img/a/{EQ[j]["slug"]}/r.webp" alt="{e(ART[j][1])}" width="900" height="1125"></a>'
        f'<h3><a href="{EQ[j]["slug"]}.html">{e(ART[j][0])}</a></h3><p class="a-e">{e(ART[j][2])}</p></article>' for j in ORDEM if j != k)
    rep = {
        "{{SLUG}}": s, "{{K}}": k, "{{N}}": e(n), "{{NC}}": e(nc), "{{AR}}": ar, "{{OFI}}": e(v["ofi"]), "{{TXT}}": txt, "{{PREMIO}}": premio,
        "{{FACTOS}}": factos, "{{SERV}}": serv, "{{EXTRAS}}": extras, "{{CHIPS}}": chips, "{{OUTROS}}": outros, "{{IG}}": a[3],
        "{{DESC}}": e(f"{nc}, {v['ofi'].replace(' · ', ', ').lower()} na Ink Drop, Paulínia-SP. Portfólio e pedido de orçamento direto com {ar} {n}."),
        "{{TEMA}}": "O que você quer fazer" if pier else "Estilo",
        "{{LOCAL}}": "Onde quer furar" if pier else "Região do corpo",
        "{{LOCAL_PH}}": "Ex.: hélix, tragus, septo, umbigo" if pier else "Ex.: antebraço direito, costas",
        "{{IDEIA_PH}}": "Joia que você imagina, se já tem outros furos, referências" if pier else "Tema, referências, o que a tatuagem significa para você",
        "{{TAM}}": "" if pier else '<label class="campo"><span>Tamanho</span><select name="tamanho"><option>Até 10 cm</option><option selected>Médio (10 a 20 cm)</option><option>Grande (mais de 20 cm)</option><option>Fechamento</option></select></label>',
        "{{SERV_T}}": "O que a Aline faz" if pier else f"O que {ar} {n} faz",
        "{{SERV_L}}": e("Perfuração segura e asséptica, com a joia certa para cada lugar do corpo." if pier else f"Os estilos em que {ar} {n} mais trabalha. Toque numa foto do portfólio para pedir uma parecida."),
        "{{PORT_L}}": e(f"Trabalhos recentes {'da' if ar == 'a' else 'do'} {n}. Toque numa foto para ver grande e, se quiser uma parecida, é só pedir."),
        "{{ENVIO}}": "Enviar pelo WhatsApp" if a[4] else "Enviar pelo Direct",
        "{{ENVIO_L}}": e(f"O pedido chega pronto no WhatsApp {'da' if ar == 'a' else 'do'} {n}. É só enviar e juntar as imagens de referência." if a[4]
                         else f"A mensagem é copiada e o Direct {'da' if ar == 'a' else 'do'} {n} abre. É só colar e enviar."),
        "{{CASA}}": "Body piercer · Ink Drop" if pier else ("Tatuadora" if ar == "a" else "Tatuador") + " residente · Ink Drop",
        "{{DUAS}}": "uma" if pier else "duas",
        "{{PASSOS}}": "".join(f'<li class="rev"><b>{t}</b><p>{x}</p></li>' for t, x in (
            [("Escolha o lugar", "Orelha, nariz, boca ou umbigo."), ("Mande referências", "Fotos de composições que você gosta."),
             ("Escolha a joia", "Ouro ou titânio, a Aline ajuda a montar."), ("Sua disponibilidade", "Dias e horários que funcionam para você.")] if pier else
            [("Mande suas ideias", "Se possível, já com imagens de referência."), ("Indique a região", "Braço direito, perna direita, costas…"),
             ("Indique o tamanho", "Se puder, meça com uma régua."), ("Sua disponibilidade", "“Eu posso às quintas” ou “só no fim de semana”.")])),
        "{{DO}}": "da" if ar == "a" else "do", "{{COM}}": "com a" if ar == "a" else "com o",
    }
    out = TPL
    for a_, b_ in rep.items(): out = out.replace(a_, b_)
    open(o(f"{s}.html"), "w", encoding="utf8").write(out)
    print(s, len(d["fotos"]), "fotos")
