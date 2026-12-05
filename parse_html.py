import re

with open('e:/pro/HTI Academia/hightech_raw.html', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

imgs = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content, re.IGNORECASE)
print(f'Total images found: {len(imgs)}')
for img in set(imgs):
    print('IMG:', img)

css_files = re.findall(r'<link[^>]+href=["\']([^"\']+\.css[^"\']*)["\']', content, re.IGNORECASE)
print('CSS:', css_files)

# find sections
sections = re.findall(r'<(?:section|div)[^>]+class=["\']([^"\']+)["\']', content, re.IGNORECASE)
print('\nUnique classes sample:', list(set(sections))[:25])

