from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
import string

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

@app.route('/')
def index():
    return app.send_static_file('index.html')

# Load model and vectorizer
model = joblib.load('model.pkl')
tfidf = joblib.load('vectorizer.pkl')
ps = PorterStemmer()

def transform_text(text):
    text = text.lower()
    text = nltk.word_tokenize(text)
    
    y = []
    for i in text:
        if i.isalnum():
            y.append(i)
            
    text = y[:]
    y.clear()
    
    for i in text:
        if i not in stopwords.words('english') and i not in string.punctuation:
            y.append(i)
            
    text = y[:]
    y.clear()
    
    for i in text:
        y.append(ps.stem(i))
        
    return " ".join(y)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    if not data or 'message' not in data:
        return jsonify({'error': 'No message provided'}), 400
    
    message = data['message']
    
    # 1. Preprocess
    transformed_msg = transform_text(message)
    
    # 2. Vectorize
    vector_input = tfidf.transform([transformed_msg])
    
    # 3. Predict
    result = model.predict(vector_input)[0]
    
    # 4. Get probability
    proba = model.predict_proba(vector_input)[0]
    confidence = float(max(proba))
    
    return jsonify({
        'prediction': result,
        'confidence': confidence,
        'message': message
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
