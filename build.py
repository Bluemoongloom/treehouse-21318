from pathlib import Path

ROOT = Path(__file__).resolve().parent


def read(path):
    return (ROOT / path).read_text(encoding="utf-8-sig")


def insert(template, tag, value):
    if template.count(tag) != 1:
        raise ValueError(f"Expected one occurrence of {tag!r}")
    return template.replace(tag, value)


def build():
    # The pinned r160 UMD build begins with a comma-terminated warning.
    warning, library = read("vendor/three.min.js").split("\n", 1)
    if not warning.startswith("console.warn(") or not warning.endswith(","):
        raise ValueError("Unexpected three.js wrapper")
    core = "/*" + read("vendor/three.LICENSE") + "*/!" + library
    world = insert(read("src/oak.js"), "// View model",
                   read("src/extra.js") + "\n// View model")
    world = insert(world, "function resize(){",
                   read("src/ao.js") + "\nfunction resize(){")
    page = insert(read("src/oak.html"), "/*CORE*/", core)
    page = insert(page, "/*WORLD*/", read("src/engine.js") + world)
    # Fixed line endings keep the standalone download identical on every OS.
    (ROOT / "index.html").write_bytes(page.replace("\n", "\r\n").encode("utf-8"))


if __name__ == "__main__":
    build()
