import requests

url = "http://127.0.0.1:5000/predict"

test_cases = [
    {"message": "Hey, are we still meeting for lunch at 1 PM?"},
    {"message": "WINNER! You have won a 1000$ gift card. Click here to claim your prize now!"}
]

for case in test_cases:
    response = requests.post(url, json=case)
    print(f"Message: {case['message']}")
    print(f"Response: {response.json()}")
    print("-" * 30)
