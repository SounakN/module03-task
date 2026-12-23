import io
import subprocess
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest.mock import patch

from tools import review_walkthroughs


class ReviewWalkthroughsTests(unittest.TestCase):
    def test_lists_targets_and_saves_copilot_reviews(self):
        with tempfile.TemporaryDirectory() as temporary_directory:
            root = Path(temporary_directory)
            input_dir = root / "modules"
            input_dir.mkdir()
            instruction_file = root / "rules.md"
            instruction_file.write_text("Check changed behavior.", encoding="utf-8")
            for name in ("b", "a"):
                (input_dir / f"walkthrough-{name}.md").write_text(
                    f"Walkthrough {name}.", encoding="utf-8"
                )
            (input_dir / "unrelated.txt").write_text("Ignore me.", encoding="utf-8")
            output = io.StringIO()
            with (
                patch("tools.review_walkthroughs.shutil.which", return_value="copilot"),
                patch("tools.review_walkthroughs.subprocess.run") as run,
                redirect_stdout(output),
            ):
                run.side_effect = [
                    subprocess.CompletedProcess([], 0, "Review A.", ""),
                    subprocess.CompletedProcess([], 0, "Review B.", ""),
                ]
                result = review_walkthroughs.main([
                    "--input-dir", str(input_dir),
                    "--instruction", str(instruction_file),
                    "--output-dir", str(root / "results"),
                ])
            self.assertEqual(result, 0)
            self.assertIn("Target files (2):", output.getvalue())
            self.assertLess(
                output.getvalue().index("walkthrough-a.md"),
                output.getvalue().index("walkthrough-b.md"),
            )
            self.assertEqual(run.call_count, 2)
            for call, name in zip(run.call_args_list, ("a", "b")):
                command = call.args[0]
                prompt = command[command.index("--prompt") + 1]
                self.assertIn("Check changed behavior.", prompt)
                self.assertIn(f"Walkthrough {name}.", prompt)
                self.assertEqual(call.kwargs["stdin"], subprocess.DEVNULL)
                self.assertIn("--deny-tool=shell", call.args[0])
                self.assertIn("--deny-tool=write", call.args[0])
                self.assertEqual(
                    (root / "results" / f"review-walkthrough-{name}.md").read_text(
                        encoding="utf-8"
                    ),
                    f"Review {name.upper()}.\n",
                )

    def test_missing_copilot_reports_installation_requirement(self):
        with (
            patch("tools.review_walkthroughs.shutil.which", return_value=None),
            redirect_stderr(io.StringIO()) as errors,
            self.assertRaises(SystemExit) as raised,
        ):
            review_walkthroughs.main([])
        self.assertEqual(raised.exception.code, 2)
        self.assertIn("copilot login", errors.getvalue())

    def test_cli_failure_empty_output_and_timeout_are_errors(self):
        outcomes = [
            subprocess.CompletedProcess([], 1, "", "Authentication required"),
            subprocess.CompletedProcess([], 0, "  ", ""),
            subprocess.TimeoutExpired("copilot", 180),
        ]
        for outcome in outcomes:
            with self.subTest(outcome=outcome), patch(
                "tools.review_walkthroughs.subprocess.run"
            ) as run:
                if isinstance(outcome, Exception):
                    run.side_effect = outcome
                else:
                    run.return_value = outcome
                with self.assertRaises(RuntimeError):
                    review_walkthroughs.request_review(
                        "copilot", "Rules", Path("walkthrough.md"), "Contents"
                    )


if __name__ == "__main__":
    unittest.main()
