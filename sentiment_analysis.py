#!/usr/bin/env python3
"""
Sentiment Analysis of User Comments by STATUS
Analyzes sentiment using VADER and TextBlob, comparing across different statuses.
"""

import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from textblob import TextBlob
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
import numpy as np
from collections import defaultdict

# Set style
sns.set_style("whitegrid")
plt.rcParams['figure.figsize'] = (15, 10)

# Read the CSV file
print("Loading data...")
df = pd.read_csv('user_comments.csv')

# Initialize sentiment analyzers
vader = SentimentIntensityAnalyzer()

print(f"Total comments: {len(df)}")
print(f"\nStatus distribution:")
print(df['STATUS'].value_counts())
print()

# Function to get VADER sentiment
def get_vader_sentiment(text):
    if pd.isna(text):
        return {'compound': 0, 'pos': 0, 'neu': 0, 'neg': 0}
    scores = vader.polarity_scores(str(text))
    return scores

# Function to get TextBlob sentiment
def get_textblob_sentiment(text):
    if pd.isna(text):
        return {'polarity': 0, 'subjectivity': 0}
    blob = TextBlob(str(text))
    return {'polarity': blob.sentiment.polarity, 'subjectivity': blob.sentiment.subjectivity}

# Function to categorize sentiment
def categorize_sentiment(compound_score):
    if compound_score >= 0.05:
        return 'Positive'
    elif compound_score <= -0.05:
        return 'Negative'
    else:
        return 'Neutral'

# Analyze sentiment for all comments
print("Analyzing sentiment...")
vader_results = df['BODY'].apply(get_vader_sentiment)
textblob_results = df['BODY'].apply(get_textblob_sentiment)

# Extract VADER scores
df['vader_compound'] = vader_results.apply(lambda x: x['compound'])
df['vader_pos'] = vader_results.apply(lambda x: x['pos'])
df['vader_neu'] = vader_results.apply(lambda x: x['neu'])
df['vader_neg'] = vader_results.apply(lambda x: x['neg'])
df['vader_category'] = df['vader_compound'].apply(categorize_sentiment)

# Extract TextBlob scores
df['textblob_polarity'] = textblob_results.apply(lambda x: x['polarity'])
df['textblob_subjectivity'] = textblob_results.apply(lambda x: x['subjectivity'])

# Calculate statistics by STATUS
print("\n" + "="*80)
print("SENTIMENT ANALYSIS BY STATUS")
print("="*80)

statuses = df['STATUS'].value_counts().index.tolist()

for status in statuses:
    status_df = df[df['STATUS'] == status]
    print(f"\n{status} ({len(status_df)} comments)")
    print("-" * 60)
    print(f"  VADER Compound Score:")
    print(f"    Mean: {status_df['vader_compound'].mean():.3f}")
    print(f"    Median: {status_df['vader_compound'].median():.3f}")
    print(f"    Std Dev: {status_df['vader_compound'].std():.3f}")
    print(f"\n  TextBlob Polarity:")
    print(f"    Mean: {status_df['textblob_polarity'].mean():.3f}")
    print(f"    Median: {status_df['textblob_polarity'].median():.3f}")
    print(f"\n  TextBlob Subjectivity:")
    print(f"    Mean: {status_df['textblob_subjectivity'].mean():.3f}")
    print(f"    Median: {status_df['textblob_subjectivity'].median():.3f}")
    print(f"\n  Sentiment Distribution (VADER):")
    sentiment_dist = status_df['vader_category'].value_counts()
    for sent, count in sentiment_dist.items():
        pct = (count / len(status_df)) * 100
        print(f"    {sent}: {count} ({pct:.1f}%)")

# Create visualizations
print("\nGenerating visualizations...")

# Figure 1: Violin plots comparing sentiment by status
fig, axes = plt.subplots(2, 2, figsize=(18, 14))

# VADER Compound Score
sns.violinplot(data=df, x='STATUS', y='vader_compound', ax=axes[0, 0], palette='Set2')
axes[0, 0].set_title('VADER Compound Score by Status', fontsize=14, fontweight='bold')
axes[0, 0].set_ylabel('Compound Score')
axes[0, 0].axhline(y=0, color='red', linestyle='--', alpha=0.5)
axes[0, 0].tick_params(axis='x', rotation=45)

# TextBlob Polarity
sns.violinplot(data=df, x='STATUS', y='textblob_polarity', ax=axes[0, 1], palette='Set2')
axes[0, 1].set_title('TextBlob Polarity by Status', fontsize=14, fontweight='bold')
axes[0, 1].set_ylabel('Polarity')
axes[0, 1].axhline(y=0, color='red', linestyle='--', alpha=0.5)
axes[0, 1].tick_params(axis='x', rotation=45)

# TextBlob Subjectivity
sns.violinplot(data=df, x='STATUS', y='textblob_subjectivity', ax=axes[1, 0], palette='Set2')
axes[1, 0].set_title('TextBlob Subjectivity by Status', fontsize=14, fontweight='bold')
axes[1, 0].set_ylabel('Subjectivity')
axes[1, 0].tick_params(axis='x', rotation=45)

# Stacked bar chart of sentiment categories
sentiment_by_status = pd.crosstab(df['STATUS'], df['vader_category'], normalize='index') * 100
sentiment_by_status.plot(kind='bar', stacked=True, ax=axes[1, 1],
                         color=['#ff6b6b', '#95e1d3', '#4ecdc4'])
axes[1, 1].set_title('Sentiment Distribution by Status (%)', fontsize=14, fontweight='bold')
axes[1, 1].set_ylabel('Percentage')
axes[1, 1].set_xlabel('Status')
axes[1, 1].legend(title='Sentiment')
axes[1, 1].tick_params(axis='x', rotation=45)

plt.tight_layout()
plt.savefig('sentiment_by_status_overview.png', dpi=300, bbox_inches='tight')
print("Saved: sentiment_by_status_overview.png")

# Figure 2: Box plots with means
fig, axes = plt.subplots(1, 2, figsize=(16, 6))

# VADER Compound with means
sns.boxplot(data=df, x='STATUS', y='vader_compound', ax=axes[0], palette='muted')
means = df.groupby('STATUS')['vader_compound'].mean()
positions = range(len(means))
axes[0].plot(positions, means, 'D', color='red', markersize=10, label='Mean', zorder=3)
axes[0].set_title('VADER Compound Score Distribution by Status', fontsize=14, fontweight='bold')
axes[0].set_ylabel('Compound Score')
axes[0].axhline(y=0, color='black', linestyle='--', alpha=0.3)
axes[0].legend()
axes[0].tick_params(axis='x', rotation=45)

# TextBlob Polarity with means
sns.boxplot(data=df, x='STATUS', y='textblob_polarity', ax=axes[1], palette='muted')
means = df.groupby('STATUS')['textblob_polarity'].mean()
axes[1].plot(positions, means, 'D', color='red', markersize=10, label='Mean', zorder=3)
axes[1].set_title('TextBlob Polarity Distribution by Status', fontsize=14, fontweight='bold')
axes[1].set_ylabel('Polarity')
axes[1].axhline(y=0, color='black', linestyle='--', alpha=0.3)
axes[1].legend()
axes[1].tick_params(axis='x', rotation=45)

plt.tight_layout()
plt.savefig('sentiment_by_status_boxplots.png', dpi=300, bbox_inches='tight')
print("Saved: sentiment_by_status_boxplots.png")

# Figure 3: Sentiment category counts
fig, ax = plt.subplots(figsize=(12, 6))
sentiment_counts = pd.crosstab(df['STATUS'], df['vader_category'])
sentiment_counts.plot(kind='bar', ax=ax, color=['#ff6b6b', '#95e1d3', '#4ecdc4'])
ax.set_title('Sentiment Category Counts by Status', fontsize=16, fontweight='bold')
ax.set_ylabel('Number of Comments')
ax.set_xlabel('Status')
ax.legend(title='Sentiment Category')
ax.tick_params(axis='x', rotation=45)

# Add count labels on bars
for container in ax.containers:
    ax.bar_label(container, label_type='center', fontsize=9)

plt.tight_layout()
plt.savefig('sentiment_category_counts.png', dpi=300, bbox_inches='tight')
print("Saved: sentiment_category_counts.png")

# Figure 4: Heatmap of average sentiment scores
fig, ax = plt.subplots(figsize=(10, 6))
sentiment_summary = df.groupby('STATUS')[['vader_compound', 'vader_pos', 'vader_neu',
                                           'vader_neg', 'textblob_polarity',
                                           'textblob_subjectivity']].mean()
sentiment_summary.columns = ['VADER\nCompound', 'VADER\nPositive', 'VADER\nNeutral',
                             'VADER\nNegative', 'TextBlob\nPolarity', 'TextBlob\nSubjectivity']
sns.heatmap(sentiment_summary, annot=True, fmt='.3f', cmap='RdYlGn', center=0,
            ax=ax, cbar_kws={'label': 'Score'}, linewidths=1)
ax.set_title('Average Sentiment Scores by Status (Heatmap)', fontsize=14, fontweight='bold')
ax.set_xlabel('')
plt.tight_layout()
plt.savefig('sentiment_heatmap.png', dpi=300, bbox_inches='tight')
print("Saved: sentiment_heatmap.png")

# Save detailed results to CSV
output_df = df[['STATUS', 'BODY', 'vader_compound', 'vader_category',
                'textblob_polarity', 'textblob_subjectivity', 'USE_CASE', 'CLIENT']]
output_df.to_csv('sentiment_analysis_results.csv', index=False)
print("Saved: sentiment_analysis_results.csv")

# Most positive and negative comments by status
print("\n" + "="*80)
print("EXTREME SENTIMENT EXAMPLES")
print("="*80)

for status in ['ACCEPTED', 'REJECTED']:
    status_df = df[df['STATUS'] == status]
    if len(status_df) > 0:
        print(f"\n{status} - Most Positive Comment:")
        most_pos = status_df.loc[status_df['vader_compound'].idxmax()]
        print(f"  Score: {most_pos['vader_compound']:.3f}")
        print(f"  Text: {most_pos['BODY'][:200]}...")

        print(f"\n{status} - Most Negative Comment:")
        most_neg = status_df.loc[status_df['vader_compound'].idxmin()]
        print(f"  Score: {most_neg['vader_compound']:.3f}")
        print(f"  Text: {most_neg['BODY'][:200]}...")

# Statistical significance testing
from scipy import stats

print("\n" + "="*80)
print("STATISTICAL COMPARISON")
print("="*80)

accepted_df = df[df['STATUS'] == 'ACCEPTED']
rejected_df = df[df['STATUS'] == 'REJECTED']

if len(accepted_df) > 0 and len(rejected_df) > 0:
    # T-test for VADER compound
    t_stat, p_value = stats.ttest_ind(accepted_df['vader_compound'],
                                       rejected_df['vader_compound'])
    print(f"\nVADER Compound Score (ACCEPTED vs REJECTED):")
    print(f"  ACCEPTED Mean: {accepted_df['vader_compound'].mean():.3f}")
    print(f"  REJECTED Mean: {rejected_df['vader_compound'].mean():.3f}")
    print(f"  T-statistic: {t_stat:.3f}")
    print(f"  P-value: {p_value:.4f}")
    print(f"  Significant difference: {'YES' if p_value < 0.05 else 'NO'}")

    # T-test for TextBlob polarity
    t_stat, p_value = stats.ttest_ind(accepted_df['textblob_polarity'],
                                       rejected_df['textblob_polarity'])
    print(f"\nTextBlob Polarity (ACCEPTED vs REJECTED):")
    print(f"  ACCEPTED Mean: {accepted_df['textblob_polarity'].mean():.3f}")
    print(f"  REJECTED Mean: {rejected_df['textblob_polarity'].mean():.3f}")
    print(f"  T-statistic: {t_stat:.3f}")
    print(f"  P-value: {p_value:.4f}")
    print(f"  Significant difference: {'YES' if p_value < 0.05 else 'NO'}")

print("\n" + "="*80)
print("ANALYSIS COMPLETE!")
print("="*80)
