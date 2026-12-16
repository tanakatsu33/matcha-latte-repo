import os


ENTRY = (
    # Prepare and sweeten the matcha.
    "Iced Matcha Latte (1 glass): Sift 4g ceremonial matcha into a bowl. "
    "Add 60g water at 80C and whisk in an M motion 20 seconds until frothy, no clumps. "
    "Stir in 8g honey. "
    # Assemble the layers and explain the water temperature.
    "Fill a glass with 100g ice, pour in 120g cold milk, "
    "then float the matcha slowly over the back of a spoon for clean layers. "
    "Tip: 80C water - boiling water scorches matcha and turns it bitter."
)


def main():
    if not isinstance(ENTRY, str):
        raise TypeError("Entry must be a single text string.")
    if not 1 <= len(ENTRY) <= 500:
        raise ValueError("Entry must contain between 1 and 500 characters.")
    if ENTRY != ENTRY.strip():
        raise ValueError("Entry must not have leading or trailing whitespace.")
    if len(ENTRY.splitlines()) != 1:
        raise ValueError("Entry must be a single line of text.")

    output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(output_dir, exist_ok=True)
    with open(os.path.join(output_dir, "entry.txt"), "w", encoding="utf-8") as output:
        output.write(ENTRY)


if __name__ == "__main__":
    main()
