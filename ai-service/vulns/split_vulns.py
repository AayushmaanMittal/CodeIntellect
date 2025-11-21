import pandas as pd

# Load full dataset
df = pd.read_csv("CVEFixes.csv")

# Filter only vulnerable samples
vuln_df = df[df["safety"] == "vulnerable"].copy()


# Count lines per code sample
vuln_df["line_count"] = vuln_df["code"].apply(lambda c: len(str(c).splitlines()))

# Filter to entries with 200 lines or fewer
filtered_df = vuln_df[vuln_df["line_count"] <= 200]

# Save filtered dataset
filtered_df.to_csv("vulns_filtered1.csv", index=False)

print(f"Saved {len(filtered_df)} filtered entries (≤200 lines) out of {len(vuln_df)} vulnerable samples.")
