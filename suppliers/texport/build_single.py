"""Build one self-contained HTML file for the Texport redesign.

Every photo, the film, the logos and the YouTube posters are embedded, so the
file opens on its own, with no media folder next to it.

    python3 build_single.py                          # index.html -> texport-redesign-single.html
    python3 build_single.py v2.html texport-v2-single.html

Photos are resized to 1600px on the long side and saved as JPEG (quality 82);
the film is re-encoded with ffmpeg if it is installed. Needs Pillow.
"""
import base64, io, json, os, re, shutil, subprocess, sys, tempfile, urllib.request
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, sys.argv[1] if len(sys.argv) > 1 else "index.html")
OUT = os.path.join(HERE, sys.argv[2] if len(sys.argv) > 2 else "texport-redesign-single.html")
MEDIA = os.path.join(HERE, "media")
FILMS = ['W-TIljZ36LM', 'NYtBbeJM0oA', '4NvkWMm3F9A', 'ms3SaxsavBg',
         'siIT4xmnsa4', 'ZPpOefXIimg', 'TAyQ826vGto', 'EyAn8_UCTwI']


def b64(data, mime):
    return "data:%s;base64,%s" % (mime, base64.b64encode(data).decode())


def photo(path):
    if path.lower().endswith(".png"):
        return b64(open(path, "rb").read(), "image/png")
    im = Image.open(path)
    im = im.convert("RGB")
    im.thumbnail((1600, 1600))
    buf = io.BytesIO()
    im.save(buf, "JPEG", quality=82, optimize=True, progressive=True)
    raw = open(path, "rb").read()
    data = buf.getvalue() if len(buf.getvalue()) < len(raw) else raw
    return b64(data, "image/jpeg")


def film(path):
    if shutil.which("ffmpeg"):
        tmp = os.path.join(tempfile.mkdtemp(), "f.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", path, "-an", "-c:v", "libx264",
                        "-crf", "26", "-preset", "slow", "-pix_fmt", "yuv420p",
                        "-movflags", "+faststart", tmp], check=True)
        if os.path.getsize(tmp) < os.path.getsize(path):
            path = tmp
    return b64(open(path, "rb").read(), "video/mp4")


def main():
    html = open(SRC, encoding="utf-8").read()
    media = {}
    for root, _, files in os.walk(MEDIA):
        for f in sorted(files):
            full = os.path.join(root, f)
            key = "media/" + os.path.relpath(full, MEDIA).replace(os.sep, "/")
            if f.lower().endswith((".jpg", ".jpeg", ".png")):
                media[key] = photo(full)
            elif f.lower().endswith(".mp4") and ".mp4" in html:
                media[key] = film(full)
    # YouTube posters for the films row (the films themselves still play from YouTube)
    for vid in (FILMS if "img.youtube.com" in html else []):
        try:
            with urllib.request.urlopen("https://img.youtube.com/vi/%s/hqdefault.jpg" % vid, timeout=20) as r:
                media["yt/%s.jpg" % vid] = b64(r.read(), "image/jpeg")
        except Exception as e:
            print("poster not embedded:", vid, e)

    # static attributes: let the page script fill them from the embedded map
    html = html.replace(' src="media/', ' data-m="media/').replace(' poster="media/', ' data-mp="media/')
    # the one CSS url()
    html = re.sub(r"url\((media/[^)]+)\)", lambda m: "url(%s)" % media[m.group(1)], html)

    # embedded videos play better from a blob than from a long data: URL
    boot = ("<script>window.TXMEDIA=%s;\n"
            "for(const k in TXMEDIA){const v=TXMEDIA[k];if(v.startsWith('data:video')){"
            "const b=atob(v.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);"
            "TXMEDIA[k]=URL.createObjectURL(new Blob([a],{type:'video/mp4'}))}}</script>\n"
            % json.dumps(media))
    html = html.replace("<script>\n(()=>{", boot + "<script>\n(()=>{", 1)
    left = re.findall(r'(?:src|poster)="media/', html)
    assert not left, "unresolved media paths"
    open(OUT, "w", encoding="utf-8").write(html)
    print("wrote %s  %.1f MB  (%d files embedded)" % (OUT, os.path.getsize(OUT) / 1e6, len(media)))


if __name__ == "__main__":
    main()
