import subprocess
import sys
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "tools" / "leap-year-util.py"


class LeapYearUtilityTests(unittest.TestCase):
    def run_utility(self, year):
        return subprocess.run(
            [sys.executable, str(SCRIPT), year], capture_output=True, text=True
        )

    def test_leap_year_rules_and_boundaries(self):
        for year, expected in (
            ("2000", "2000 is a leap year."),
            ("2024", "2024 is a leap year."),
            ("1900", "1900 is not a leap year."),
            ("2023", "2023 is not a leap year."),
            ("1000", "1000 is not a leap year."),
            ("3000", "3000 is not a leap year."),
        ):
            with self.subTest(year=year):
                result = self.run_utility(year)
                self.assertEqual(result.returncode, 0)
                self.assertEqual(result.stdout.strip(), expected)

    def test_invalid_years_report_errors(self):
        for year in ("999", "3001", "-1000", "02000", "2abc"):
            with self.subTest(year=year):
                result = self.run_utility(year)
                self.assertNotEqual(result.returncode, 0)
                self.assertIn("error:", result.stderr)
                self.assertEqual(result.stdout, "")


if __name__ == "__main__":
    unittest.main()
