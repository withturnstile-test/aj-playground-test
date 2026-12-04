import pytest

from src.calc import add, multiply, subtract


def test_add():
    assert add(2, 3) == 5


def test_subtract():
    assert subtract(5, 3) == 2


@pytest.mark.parametrize(
    ("a", "b", "expected"),
    [(0, 0, 0), (-1, 1, 0), (1.5, 2.25, 3.75)],
)
def test_add_cases(a, b, expected):
    assert add(a, b) == pytest.approx(expected)


@pytest.mark.parametrize(
    ("a", "b", "expected"),
    [(0, 0, 0), (1, 5, -4), (0.3, 0.1, 0.2)],
)
def test_subtract_cases(a, b, expected):
    assert subtract(a, b) == pytest.approx(expected)


@pytest.mark.parametrize(
    ("a", "b", "expected"),
    [(4, 3, 12), (0, 5, 0), (-2, 3, -6), (1.5, 2, 3)],
)
def test_multiply_cases(a, b, expected):
    assert multiply(a, b) == pytest.approx(expected)
