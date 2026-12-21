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
