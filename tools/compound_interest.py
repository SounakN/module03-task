import argparse
import math


def main():
    parser = argparse.ArgumentParser(
        description="Calculate compound interest. Enter the annual rate as a percentage."
    )
    parser.add_argument("principal", type=float, help="initial principal amount")
    parser.add_argument("annual_rate", type=float, help="annual interest rate (e.g. 5 for five percent)")
    parser.add_argument("compounds_per_year", type=int, help="number of compounding periods per year")
    parser.add_argument("years", type=float, help="total investment duration in years")
    args = parser.parse_args()

    if not math.isfinite(args.principal) or args.principal < 0:
        parser.error("principal must be a finite, non-negative number")
    if not math.isfinite(args.annual_rate):
        parser.error("annual_rate must be a finite number")
    if args.compounds_per_year <= 0:
        parser.error("compounds_per_year must be a positive integer")
    if not math.isfinite(args.years) or args.years < 0:
        parser.error("years must be a finite, non-negative number")

    periodic_rate = args.annual_rate / 100 / args.compounds_per_year
    if 1 + periodic_rate <= 0:
        parser.error("annual_rate is too low for the selected compounding frequency")

    try:
        final_amount = args.principal * (1 + periodic_rate) ** (
            args.compounds_per_year * args.years
        )
    except OverflowError:
        parser.error("input values result in an amount too large to calculate")

    if not math.isfinite(final_amount):
        parser.error("input values result in an amount too large to calculate")

    interest_earned = final_amount - args.principal
    print(f"Final amount: {final_amount:.2f}")
    print(f"Interest earned: {interest_earned:.2f}")


if __name__ == "__main__":
    main()
