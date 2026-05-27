#!/usr/bin/env python3
"""
Generate word clouds from user comments CSV file.
Creates separate word clouds for each use_case.
"""

import pandas as pd
import matplotlib.pyplot as plt
from wordcloud import WordCloud, STOPWORDS
import re
from collections import Counter

# Read the CSV file
df = pd.read_csv('user_comments.csv')

# Print basic info
print(f"Total comments: {len(df)}")
print(f"Use cases found: {df['USE_CASE'].unique()}")
print(f"Comment count by use_case:")
print(df['USE_CASE'].value_counts())

# Function to clean text
def clean_text(text):
    if pd.isna(text):
        return ""
    # Convert to string
    text = str(text)
    # Remove CPT codes (5-digit numbers)
    text = re.sub(r'\b\d{5}\b', '', text)
    # Remove dates
    text = re.sub(r'\d{1,2}/\d{1,2}/\d{2,4}', '', text)
    # Remove other numbers
    text = re.sub(r'\b\d+\b', '', text)
    # Convert to lowercase
    text = text.lower()
    return text

# Custom stopwords (in addition to default ones)
custom_stopwords = set(STOPWORDS)
custom_stopwords.update([
    'patient', 'provider', 'visit', 'cpt', 'code', 'documentation',
    'documented', 'doc', 'md', 'dr', 'per', 'bill', 'billed', 'billing',
    'note', 'notes', 'service', 'services', 'would', 'could', 'one',
    'two', 'three', 'four', 'also', 'review', 'reviewed', 'level',
    'mdm', 'moderate', 'high', 'low', 'support', 'supported', 'supports',
    'agree', 'indicates', 'indicating', 'states', 'stating'
])

# Combine all text from Body column
all_text = ' '.join(df['BODY'].apply(clean_text))

# Create overall word cloud
print("\nGenerating overall word cloud...")
wordcloud_all = WordCloud(
    width=1600,
    height=800,
    background_color='white',
    stopwords=custom_stopwords,
    max_words=100,
    colormap='viridis'
).generate(all_text)

plt.figure(figsize=(20, 10))
plt.imshow(wordcloud_all, interpolation='bilinear')
plt.axis('off')
plt.title('Word Cloud - All Comments', fontsize=24, fontweight='bold')
plt.tight_layout(pad=0)
plt.savefig('wordcloud_all_comments.png', dpi=300, bbox_inches='tight')
print("Saved: wordcloud_all_comments.png")

# Create word clouds for each use_case
use_cases = df['USE_CASE'].dropna().unique()

for use_case in sorted(use_cases):
    print(f"\nGenerating word cloud for use_case: {use_case}")

    # Filter data for this use_case
    use_case_df = df[df['USE_CASE'] == use_case]
    use_case_text = ' '.join(use_case_df['BODY'].apply(clean_text))

    # Skip if not enough text
    if len(use_case_text.strip()) < 50:
        print(f"  Skipping {use_case} - insufficient text")
        continue

    # Create word cloud
    wordcloud = WordCloud(
        width=1600,
        height=800,
        background_color='white',
        stopwords=custom_stopwords,
        max_words=100,
        colormap='plasma'
    ).generate(use_case_text)

    plt.figure(figsize=(20, 10))
    plt.imshow(wordcloud, interpolation='bilinear')
    plt.axis('off')
    plt.title(f'Word Cloud - {use_case}\n({len(use_case_df)} comments)',
              fontsize=24, fontweight='bold')
    plt.tight_layout(pad=0)

    # Save with safe filename
    safe_filename = f"wordcloud_{use_case.replace('/', '_').replace(' ', '_')}.png"
    plt.savefig(safe_filename, dpi=300, bbox_inches='tight')
    print(f"  Saved: {safe_filename}")

print("\n" + "="*60)
print("Word cloud generation complete!")
print("="*60)

# Print top words overall
print("\nTop 20 words across all comments:")
words = all_text.split()
words = [w for w in words if len(w) > 3 and w not in custom_stopwords]
word_freq = Counter(words)
for word, count in word_freq.most_common(20):
    print(f"  {word}: {count}")
