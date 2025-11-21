import sys
from unittest.mock import MagicMock

# -------------------------------------------------------------------
# MOCK MODULES TO PREVENT REAL IMPORTS
# -------------------------------------------------------------------
mock_modules = [
    "pinecone",
    "pinecone.Pinecone",
    "pinecone.ServerlessSpec",
    "unixcoder",
    "torch",
    "openai",
]

for m in mock_modules:
    sys.modules[m] = MagicMock()

from fastapi.testclient import TestClient
from unittest.mock import patch, MagicMock
import pytest
from main import app

client = TestClient(app)


# -------------------------------------------------------------------
# FIXED MODEL MOCK
# -------------------------------------------------------------------
@pytest.fixture
def mock_model():
    with patch("main.model") as mock:
        # mock tokenization result
        mock.tokenize.return_value = [[1, 2, 3]]

        # fake embedding object
        fake_embed = MagicMock()
        fake_embed.mean.return_value = MagicMock()

        # FIX: model(ids) should return (None, fake_embed)
        mock.return_value = (None, fake_embed)

        yield mock


# -------------------------------------------------------------------
# FIXED TORCH MOCK
# -------------------------------------------------------------------
@pytest.fixture
def mock_torch():
    class FakeTensor:
        def to(self, device):
            return self

    class FakeNoGrad:
        def __enter__(self): return None
        def __exit__(self, *a): return None

    with patch("main.torch") as mock:
        mock.tensor.return_value = FakeTensor()
        mock.no_grad.return_value = FakeNoGrad()
        yield mock


# -------------------------------------------------------------------
# PINECONE MOCK
# -------------------------------------------------------------------
@pytest.fixture
def mock_pinecone():
    with patch("main.index") as mock:
        mock.upsert.return_value = {"upserted": 1}
        mock.query.return_value = {
            "matches": [
                {
                    "id": "python_123",
                    "score": 0.87,
                    "metadata": {
                        "language": "python",
                        "safety": "vulnerable",
                        "code": "print('x')"
                    }
                }
            ]
        }
        yield mock


# -------------------------------------------------------------------
# LLM MOCK (Groq / OpenAI)
# -------------------------------------------------------------------
@pytest.fixture
def mock_llm():

    class FakeResponse:
        class Choice:
            class Message:
                content = (
                    "[VULNERABILITIES]\n"
                    "- Type: high\n"
                    "- Title: Test Vuln\n\n"
                    "[DETAILED ANALYSIS]\n"
                    "details...\n\n"
                    "[RECOMMENDATIONS]\n"
                    "recommendations...\n\n"
                    "[FIXED_CODE]\n"
                    "```python\n"
                    "print(\"fixed\")\n"
                    "```"
                )
            message = Message()
        choices = [Choice()]

    fake = MagicMock()
    fake.chat.completions.create.return_value = FakeResponse()

    with patch("main.client", fake):
        yield fake


# -------------------------------------------------------------------
# BASIC TESTS
# -------------------------------------------------------------------
def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["message"] == "VulnFinder backend is alive"


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


# -------------------------------------------------------------------
# EMBED ENDPOINT TEST
# -------------------------------------------------------------------
def test_embed(mock_model, mock_torch):
    response = client.post("/embed", json={"code": "print('hello')"})
    assert response.status_code == 200
    assert "embedding" in response.json()


# -------------------------------------------------------------------
# EMBED SAVE TEST
# -------------------------------------------------------------------
def test_embed_save(mock_model, mock_torch, mock_pinecone):
    response = client.post(
        "/embed/save",
        json={"code": "x=1", "language": "python", "safety": "vulnerable"}
    )
    assert response.status_code == 200
    assert response.json()["message"] == "Vulnerability vector saved to Pinecone"


# -------------------------------------------------------------------
# EMBED SEARCH TEST
# -------------------------------------------------------------------
def test_embed_search(mock_model, mock_torch, mock_pinecone):
    response = client.post("/embed/search", json={"code": "print(1)"})
    assert response.status_code == 200

    data = response.json()
    assert "matches" in data
    assert data["matches"][0]["id"] == "python_123"


# -------------------------------------------------------------------
# EXPLAIN ENDPOINT TEST
# -------------------------------------------------------------------
def test_explain(mock_model, mock_torch, mock_pinecone, mock_llm):
    response = client.post(
        "/explain",
        json={"code": "print(1)", "language": "python", "similar": []}
    )

    assert response.status_code == 200
    data = response.json()

    assert "report" in data
    
    
