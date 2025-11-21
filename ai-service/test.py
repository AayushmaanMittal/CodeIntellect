# Standalone script to test UniXcoder embeddings on sample code snippets.
# - Loads the UniXcoder model
# - Generates embeddings from a code sample
# - Prints out embedding shape and vector

import torch
from unixcoder import UniXcoder

# Load model
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model = UniXcoder("microsoft/unixcoder-base")
model.to(device)
model.eval()

# Sample function to test
code_snippet = "def login(user, password): if user and password: return True"

# Tokenize & encode
tokens = model.tokenize([code_snippet], max_length=512, mode="<encoder-only>")
ids = torch.tensor(tokens).to(device)
with torch.no_grad():
    _, embedding = model(ids)

print("Embedding shape:", embedding.shape)
print("Vector:", embedding)
