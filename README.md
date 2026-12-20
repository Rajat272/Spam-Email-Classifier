# Spam Email / SMS Classifier

A Python machine learning notebook ([spam_classifier_colab.ipynb](spam_classifier_colab.ipynb)) that classifies messages as **Spam** or **Ham** using TF-IDF vectorization and Multinomial Naive Bayes. Designed to run in **Google Colab** and **standard Jupyter** environments.

## Overview

- **Dataset:** SMS Spam Collection (`sms.tsv`, 5,572 messages, loaded directly from GitHub URL)
- **Preprocessing (NLTK):** Lowercasing, word tokenization (`punkt` / `punkt_tab`), alphanumeric filtering, English stopword removal (`stopwords`), and Porter stemming (`PorterStemmer`)
- **Feature Extraction:** `TfidfVectorizer(max_features=3000)` (fit on training data only to prevent data leakage)
- **Train/Test Split:** 80% train / 20% test (`random_state=2`)
- **Model:** `MultinomialNB` (scikit-learn)
- **Interactive UI:** `ipywidgets` text box and button calling `predict(text)`

## Performance

Evaluated on the 20% test split (1,115 messages):

- **Accuracy:** `96.68%` (`0.9668`)
- **Spam Precision:** `1.00`
- **Spam Recall:** `0.77`

## How to Run

### Option 1: Google Colab
1. Upload `spam_classifier_colab.ipynb` to Google Colab (or open it directly from your GitHub repository).
2. Run all cells top to bottom (`Runtime` → `Run all`).
3. Use the interactive widget at the bottom to enter any message and click **Analyze Message**.

### Option 2: Local Jupyter Notebook
1. Ensure Python 3 and Jupyter are installed.
2. Open the notebook:
   ```bat
   jupyter notebook spam_classifier_colab.ipynb
   ```
3. Run all cells top to bottom. The first cell installs `ipywidgets` if missing, and subsequent cells download the required NLTK data and dataset automatically.

## Output Artifacts

Running the notebook saves the trained model and vectorizer in the working directory:
- `model.pkl`
- `vectorizer.pkl`
