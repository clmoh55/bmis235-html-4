"""
make_voices.py: record a voice clip for every line the site says out loud.

Why: Chrome's built-in speech (speechSynthesis) hangs silently on Mac, so
every say("...") on the site plays a recorded MP3 instead (see voice.js).
voice.js turns the words into a file name with the same slug() rule as below,
then plays audio/say/<slug>.mp3. If a clip is missing it falls back to the
browser voice and prints  [voice] missing clip: ...  in the console.

RULE FOR NEW FEATURES: anything new that talks should call say("..."), and its
words must be listed here (literal say("...") calls and data-say="..." are
found automatically; lines built from variables go in dynamic_lines()).
Then run:

    pip install kokoro-onnx soundfile
    python3 tools/make_voices.py            # records only the missing clips
    python3 tools/make_voices.py --check    # just list what's missing

It needs ffmpeg and the Kokoro voice model (downloaded on first run, ~120 MB).
"""
import os
import re
import subprocess
import sys
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "audio" / "say"
MODEL_DIR = Path(os.environ.get("KOKORO_DIR", Path.home() / ".cache" / "kokoro"))
MODEL_URLS = {
    "kokoro.onnx": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.int8.onnx",
    "voices.bin": "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin",
}
VOICE = "af_heart"      # the site's main narrator voice
SPEED = 0.9


def slug(text):
    """Must match slug() in voice.js exactly."""
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:80].rstrip("-")


def strip_emoji(text):
    """Same as text.replace(/[^\\w\\s!',.?]/g, "") in JavaScript (ASCII \\w)."""
    return re.sub(r"[^A-Za-z0-9_\s!',.?]", "", text)


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def js_string_pairs(src, array_name):
    """Pull ["a", "b"] pairs out of a JS array like  const NAME = [ ["x","y"], ... ];"""
    block = src.split("const " + array_name + " = [", 1)[1].split("];", 1)[0]
    return re.findall(r'\[\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"\s*\]', block)


def literal_lines():
    lines = set()
    for js in ROOT.glob("*.js"):
        for m in re.finditer(r'\bsay\(\s*"((?:[^"\\]|\\.)*)"\s*\)', js.read_text(encoding="utf-8")):
            lines.add(m.group(1))
    for page in ROOT.glob("*.html"):
        html = page.read_text(encoding="utf-8")
        lines.update(re.findall(r'data-say="([^"]+)"', html))
        for h1 in re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.S):     # bouncy titles read themselves
            lines.add(strip_emoji(re.sub(r"<[^>]+>", "", h1)).replace("&amp;", "&"))
    return lines


def dynamic_lines():
    """Lines that fun.js / script.js build from variables. Keep in sync with the code."""
    fun, script = read("fun.js"), read("script.js")
    kid = re.search(r'const KID_NAME\s*=\s*"([^"]+)"', script).group(1)
    lines = set()

    # Color Hunt
    for name, _hex in re.findall(r'\["(\w+)", "(#[0-9a-fA-F]{6})"\]', fun.split("function setupColorHunt", 1)[1].split("function ", 1)[0]):
        lines |= {f"Can you find {name}?", f"Yes! {name}!", f"That's {name}. Try again!"}
    # Balloon Pop score (about 38 is the most a 30-second game can make)
    lines |= {f"You popped {n} balloons!" for n in range(0, 41)}
    # Talking star counter
    lines |= {f"You have {n}" + (" star!" if n == 1 else " stars!") + " Way to go!" for n in range(0, 151)}
    # Bubbles with friends
    lines |= {words for _face, words in js_string_pairs(fun, "BUBBLE_FRIENDS")}
    # Surprise gift: jokes, animal sounds, name lines
    lines |= {f"{q} ... {a}" for q, a in js_string_pairs(fun, "JOKES")}
    for words in re.findall(r'\["[^"]+", "(The \w+ says [^"]+)"\]', fun):
        lines.add(words)
    lines |= {
        f"Princess {kid}, you are royalty!",
        f"Peekaboo! I see you, {kid}!",
        f"You caught a wishing star! Close your eyes and make a wish, {kid}!",
    }
    # Drawing Studio + Break Time: every  say: "..."  field in their lists
    for name in ("draw-studio.js", "break.js"):
        lines |= set(re.findall(r'\bsay:\s*"((?:[^"\\]|\\.)*)"', read(name)))
    # (ABC page letters are recorded separately in audio/a.mp3 ... by abc-fix.js)
    return lines


def speakable(text):
    """Small fixes so the voice says things the way a 4-year-old expects."""
    t = text.replace(" ... ", "... ")
    t = re.sub(r"\bA B C\b", "Ay, Bee, See", t)
    t = re.sub(r"\bABCs\b", "Ay Bee Sees", t)
    t = re.sub(r"\bROAR\b", "Roarrr", t)
    t = re.sub(r"\bSO\b", "so", t)
    t = re.sub(r"\bHTML\b", "H T M L", t)
    return t


def ensure_model():
    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    for name, url in MODEL_URLS.items():
        path = MODEL_DIR / name
        if not path.exists():
            print("downloading", name, "...")
            urllib.request.urlretrieve(url, path)
    return MODEL_DIR


def main():
    lines = sorted({l.strip() for l in literal_lines() | dynamic_lines() if slug(l)})
    missing = [l for l in lines if not (OUT / (slug(l) + ".mp3")).exists()]
    print(f"{len(lines)} spoken lines, {len(missing)} missing clips")
    if "--check" in sys.argv:
        for l in missing:
            print("  missing:", l)
        return
    if not missing:
        return
    from kokoro_onnx import Kokoro
    import soundfile as sf
    model = ensure_model()
    k = Kokoro(str(model / "kokoro.onnx"), str(model / "voices.bin"))
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        for i, line in enumerate(missing, 1):
            audio, sr = k.create(speakable(line), voice=VOICE, speed=SPEED, lang="en-us")
            wav = Path(tmp) / "clip.wav"
            sf.write(wav, audio, sr)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(wav), "-ac", "1", "-b:a", "48k",
                            str(OUT / (slug(line) + ".mp3"))], check=True)
            print(f"[{i}/{len(missing)}] {line}")


if __name__ == "__main__":
    main()
