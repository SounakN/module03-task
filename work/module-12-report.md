# Module 12 Completion Report

## Instruction File
- Filename: instructions/verify-leap-year-.agent.md

```text
- Use `tools/leap-year-util.py` when asked whether a year is a leap year.
- Ask for the year if it is missing; do not assume one.
- Accept only a four-digit year from 1000 through 3000, inclusive; ask for a valid year if the supplied value is outside this range or not four digits.
- Run from the project root: `python .\tools\leap-year-util.py <year>`, replacing `<year>` with the supplied year.
- Present the year and whether it is a leap year, using the tool's output.
- Report tool errors explicitly; do not invent a result.
```

## Script File
- Filename: tools/leap-year-util.py
- Language: Python

```python
import argparse
import calendar


def year_argument(value):
    if len(value) != 4 or any(character not in "0123456789" for character in value):
        raise argparse.ArgumentTypeError("year must be a four-digit number from 1000 to 3000")
    year = int(value)
    if not 1000 <= year <= 3000:
        raise argparse.ArgumentTypeError("year must be between 1000 and 3000")
    return year


def main():
    parser = argparse.ArgumentParser(description="Check whether a year is a leap year.")
    parser.add_argument("year", type=year_argument, help="four-digit year from 1000 to 3000")
    args = parser.parse_args()

    if calendar.isleap(args.year):
        print(f"{args.year} is a leap year.")
    else:
        print(f"{args.year} is not a leap year.")


if __name__ == "__main__":
    main()
```

## Script Execution Output
```text
usage: leap-year-util.py [-h] year

Check whether a year is a leap year.

positional arguments:
  year        four-digit year from 1000 to 3000

options:
  -h, --help  show this help message and exit
```
