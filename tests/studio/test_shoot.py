"""Exercise studio output safety without launching a renderer."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import shoot


class StudioFiles(unittest.TestCase):
    def setUp(self) -> None:
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name).resolve()

    def test_collects_safe_names_and_rejects_paths(self) -> None:
        shots = shoot.collect(["arrival", "gate:middle1"], ['{"name":"iris detail-2.1"}'])
        self.assertEqual([s["name"] for s in shots], ["arrival", "gate-middle1", "iris detail-2.1"])
        for name in (None, 1, "", "..", "/out", "../out", "a/b", "a\\b", "a\0b", "a\nb"):
            with self.subTest(name=name), self.assertRaises(ValueError):
                shoot.collect([], [json.dumps({"name": name})])
        with self.assertRaises(ValueError):
            shoot.collect(["gate:../../out"], [])

    def test_rejects_duplicates_before_creating_output(self) -> None:
        out = self.root / "results"
        argv = ["shoot.py", "--out", str(out), "--overwrite", "main", "--custom", '{"name":"MAIN"}']
        with patch("sys.argv", argv), patch("sys.stderr"), patch.object(shoot, "render") as render:
            with self.assertRaises(SystemExit) as error:
                shoot.main()
            self.assertEqual(error.exception.code, 2)
            render.assert_not_called()
        self.assertFalse(out.exists())

    def test_overwrite_is_explicit_and_replaces_only_the_named_file(self) -> None:
        with shoot.output_folder(self.root) as folder:
            shoot.save(folder, "main.png", b"original", False)
            with self.assertRaises(ValueError):
                shoot.save(folder, "main.png", b"new", False)
            os.link(self.root / "main.png", self.root / "backup.png")
            shoot.save(folder, "main.png", b"new", True)
        self.assertEqual((self.root / "main.png").read_bytes(), b"new")
        self.assertEqual((self.root / "backup.png").read_bytes(), b"original")

    def test_refuses_symlinks_in_output_path_and_files(self) -> None:
        link = self.root / "alias"
        link.symlink_to(self.root, target_is_directory=True)
        with self.assertRaises(OSError), shoot.output_folder(link / "results"):
            self.fail("Followed a directory link")
        self.assertFalse((self.root / "results").exists())
        target = self.root / "original"
        target.write_bytes(b"keep")
        with shoot.output_folder(self.root) as folder:
            for name in ("main.png", "report.json"):
                (self.root / name).symlink_to(target)
                with self.assertRaises(ValueError):
                    shoot.save(folder, name, b"new", True)
            with self.assertRaises(ValueError):
                shoot.save(folder, "../out.png", b"new", True)
        self.assertEqual(target.read_bytes(), b"keep")

    def test_racing_creation_cannot_overwrite_a_capture(self) -> None:
        with shoot.output_folder(self.root) as folder:
            # Model another process winning the filename after preflight.
            with patch.object(shoot, "check_target"):
                (self.root / "main.png").write_bytes(b"other")
                with self.assertRaises(FileExistsError):
                    shoot.save(folder, "main.png", b"new", False)
        self.assertEqual((self.root / "main.png").read_bytes(), b"other")
        self.assertEqual(list(self.root.iterdir()), [self.root / "main.png"])

    def test_reserving_slots_keeps_lock_contents_and_refuses_links(self) -> None:
        lock = self.root / "observatory-studio.lock"
        lock.write_bytes(b"keep")
        with patch.object(tempfile, "gettempdir", return_value=str(self.root)):
            for exclusive in (False, True):
                with shoot.reserve(exclusive):
                    self.assertEqual(lock.read_bytes(), b"keep")
            queue = self.root / "observatory-studio-queue.lock"
            queue.unlink()
            queue.symlink_to(lock)
            with self.assertRaises(OSError), shoot.reserve(False):
                self.fail("Followed a lock link")
        self.assertEqual(lock.read_bytes(), b"keep")


if __name__ == "__main__":
    unittest.main()
