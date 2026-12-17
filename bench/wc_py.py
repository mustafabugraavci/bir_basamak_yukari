import sys

with open(sys.argv[1], "rb") as f:
    print(len(f.read().split()))
