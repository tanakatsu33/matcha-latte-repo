import errno
from pathlib import Path


SETUP = "Iced Matcha Latte (serves 1): Sift 4g ceremonial matcha into a bowl. "
WHISK = "Add 50g water at 80C and whisk in an M motion 20 seconds until frothy, no lumps. Stir in 8g honey until dissolved. "
LAYER = "Fill a glass with 100g ice, pour in 180g cold milk, then float the matcha slowly over the back of a spoon for clean layers. "
TIP = "Tip: never use boiling water - above 80C it turns matcha bitter; keep matcha:water at 4:50."
TEXT = SETUP + WHISK + LAYER + TIP


def main():
    assert 1 <= len(TEXT) <= 500
    assert TEXT.strip()
    assert not TEXT.endswith(("\n", "\r"))
    payload = TEXT.encode("utf-8")
    destination = Path("/output/entry.txt")
    try:
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(payload)
    except OSError as error:
        if error.errno not in (errno.EACCES, errno.EPERM, errno.EROFS):
            raise
        destination = Path("entry.txt")
        destination.write_bytes(payload)
    print(destination)


if __name__ == "__main__":
    main()
