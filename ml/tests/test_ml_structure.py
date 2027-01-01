from pathlib import Path


ML_ROOT = Path(__file__).resolve().parents[1]
SRC_ROOT = ML_ROOT / "src"


def test_ml_source_directories_exist():
    expected_directories = [
        "ingestion",
        "preprocessing",
        "datasets",
        "models",
        "training",
        "evaluation",
    ]

    for directory in expected_directories:
        assert (SRC_ROOT / directory).is_dir()


def test_ml_packages_have_init_files():
    expected_packages = [
        SRC_ROOT,
        SRC_ROOT / "ingestion",
        SRC_ROOT / "preprocessing",
        SRC_ROOT / "datasets",
        SRC_ROOT / "models",
        SRC_ROOT / "training",
        SRC_ROOT / "evaluation",
    ]

    for package in expected_packages:
        assert (package / "__init__.py").is_file()