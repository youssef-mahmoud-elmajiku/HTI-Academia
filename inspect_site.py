import re

with open('e:/pro/HTI Academia/hightech_raw.html', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# Let's find all text blocks and headings
lines = [line.strip() for line in re.sub('<[^<]+?>', '\n', content).split('\n') if line.strip()]

print('--- FIRST 100 TEXT LINES FROM ACTUAL SITE ---')
for l in lines[:100]:
    print(l)

